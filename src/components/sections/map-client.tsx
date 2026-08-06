'use client';

import { MapPin, Navigation, Clock, Map as MapIcon, Car, Footprints, XCircle, AlertCircle, Activity, ExternalLink } from 'lucide-react';
import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';

const COMPANY_LOCATION: [number, number] = [9.015444615617362, 38.787115225821225];
const GOOGLE_MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${COMPANY_LOCATION[0]},${COMPANY_LOCATION[1]}`;

type DriveMode = 'DRIVING' | 'WALKING';

export default function MapClient() {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<L.Map | null>(null);

    // Nav services
    const routingControlRef = useRef<L.Routing.Control | null>(null);

    // Markers & user location
    const [userLoc, setUserLoc] = useState<[number, number] | null>(null);
    const userMarkerRef = useRef<L.Marker | null>(null);
    const watcherRef = useRef<number | null>(null);

    // UI states
    const [showTooltip, setShowTooltip] = useState(false);
    const [isNavigating, setIsNavigating] = useState(false);
    const [routeInfo, setRouteInfo] = useState<{ distance: string; duration: string } | null>(null);
    const [travelMode, setTravelMode] = useState<DriveMode>('DRIVING');
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [mapLoaded, setMapLoaded] = useState(false);

    useEffect(() => {
        if (!mapContainerRef.current || mapRef.current) return;

        // Leaflet icon fix for Next.js
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
            iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
            shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        });

        const map = L.map(mapContainerRef.current, {
            zoomControl: false,
            attributionControl: false,
            minZoom: 4,
            maxZoom: 19
        }).setView(COMPANY_LOCATION, 16);

        mapRef.current = map;

        // Modern, clean vector-styled tiles from CartoDB Voyager
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(map);

        L.control.zoom({ position: 'bottomright' }).addTo(map);

        // Custom branded marker pin with pulsing effect
        const companyIcon = L.divIcon({
            html: `
                <div style="position: relative; display: flex; align-items: center; justify-content: center;">
                    <div style="position: absolute; width: 44px; height: 44px; background-color: rgba(220, 38, 38, 0.25); border-radius: 50%; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
                    <div style="background-color: #111111; color: white; border-radius: 50%; padding: 10px; box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4); border: 2px solid white; display: flex; align-items: center; justify-content: center;">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                    </div>
                </div>
            `,
            className: 'custom-company-icon',
            iconSize: [44, 44],
            iconAnchor: [22, 22]
        });

        const companyMarker = L.marker(COMPANY_LOCATION, { icon: companyIcon }).addTo(map);
        companyMarker.on('click', () => setShowTooltip(t => !t));

        // Ensure proper rendering of map tiles after mount
        const invalidateTimer = setTimeout(() => {
            if (mapRef.current) {
                mapRef.current.invalidateSize();
            }
            setMapLoaded(true);
            setShowTooltip(true);
        }, 300);

        // Handle window resize events to keep tile grid responsive
        const handleResize = () => {
            if (mapRef.current) {
                mapRef.current.invalidateSize();
            }
        };
        window.addEventListener('resize', handleResize);

        return () => {
            clearTimeout(invalidateTimer);
            window.removeEventListener('resize', handleResize);
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []);

    // Live Route Calculation
    const calculateRoute = useCallback((origin: [number, number], mode: DriveMode = travelMode) => {
        if (!mapRef.current) return;

        if (routingControlRef.current) {
            try {
                const control = routingControlRef.current as any;
                control._clearLines = () => { };
                mapRef.current.removeControl(control as L.Control);
            } catch (e) { }
            routingControlRef.current = null;
        }

        const router = (L.Routing as any).osrmv1({
            serviceUrl: 'https://router.project-osrm.org/route/v1',
            profile: mode === 'DRIVING' ? 'driving' : 'foot'
        });

        const controlOptions: any = {
            waypoints: [
                L.latLng(origin[0], origin[1]),
                L.latLng(COMPANY_LOCATION[0], COMPANY_LOCATION[1])
            ],
            router: router,
            lineOptions: {
                styles: [{ color: '#2563eb', weight: 6, opacity: 0.95 }],
                extendToWaypoints: true,
                missingRouteTolerance: 10
            },
            showAlternatives: false,
            fitSelectedRoutes: true,
            show: false,
            addWaypoints: false,
            routeWhileDragging: false,
            createMarker: () => null,
            defaultErrorHandler: function (e: any) {
                console.warn('Routing warn:', e?.error || e);
            }
        };

        try {
            const control = L.Routing.control(controlOptions).addTo(mapRef.current);
            routingControlRef.current = control;

            control.on('routesfound', function (e: any) {
                const routes = e.routes;
                if (!routes || routes.length === 0) return;
                const summary = routes[0].summary;
                let dist = summary.totalDistance;
                let time = summary.totalTime;

                setRouteInfo({
                    distance: dist > 1000 ? (dist / 1000).toFixed(1) + ' km' : Math.round(dist) + ' m',
                    duration: Math.round(time / 60) + ' min'
                });
                setErrorMsg(null);
            });

            control.on('routingerror', function () {
                setErrorMsg("Unable to calculate route. Use Google Maps for direct directions.");
                setRouteInfo(null);
            });
        } catch (e) {
            setErrorMsg("Routing service temporary unavailable.");
        }
    }, [travelMode]);

    // Handle user clicking Navigation start
    const startNavigation = () => {
        setIsNavigating(true);
        setErrorMsg(null);
        setShowTooltip(false);

        if (!navigator.geolocation) {
            setErrorMsg("Geolocation is not supported by your browser.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const pos: [number, number] = [position.coords.latitude, position.coords.longitude];
                setUserLoc(pos);
                updateUserMarker(pos);
                calculateRoute(pos, travelMode);

                watcherRef.current = navigator.geolocation.watchPosition(
                    (newPos) => {
                        const newCoords: [number, number] = [newPos.coords.latitude, newPos.coords.longitude];
                        setUserLoc(newCoords);
                        updateUserMarker(newCoords);
                        calculateRoute(newCoords, travelMode);
                    },
                    (err) => {
                        console.warn("Watch error", err);
                    },
                    { enableHighAccuracy: true, maximumAge: 10000, timeout: 10000 }
                );
            },
            (err) => {
                setIsNavigating(false);
                handleGeoError(err);
            },
            { enableHighAccuracy: true }
        );
    };

    const handleGeoError = (err: GeolocationPositionError) => {
        if (err.code === 1) setErrorMsg("Location permission denied. Please enable location access.");
        else if (err.code === 2) setErrorMsg("Position unavailable. Check network or GPS status.");
        else setErrorMsg("Failed to retrieve location.");
    };

    // Kill the navigation
    const stopNavigation = () => {
        setIsNavigating(false);
        setRouteInfo(null);
        setErrorMsg(null);

        if (watcherRef.current !== null) {
            navigator.geolocation.clearWatch(watcherRef.current);
            watcherRef.current = null;
        }

        if (routingControlRef.current && mapRef.current) {
            try {
                mapRef.current.removeControl(routingControlRef.current as L.Control);
            } catch (e) { }
            routingControlRef.current = null;
        }

        if (userMarkerRef.current && mapRef.current) {
            mapRef.current.removeLayer(userMarkerRef.current);
            userMarkerRef.current = null;
        }
        setUserLoc(null);

        if (mapRef.current) {
            mapRef.current.setView(COMPANY_LOCATION, 16);
            mapRef.current.invalidateSize();
        }
        setShowTooltip(true);
    };

    // Hot-reload the route dynamically if travel mode changes
    useEffect(() => {
        if (isNavigating && userLoc) {
            calculateRoute(userLoc, travelMode);
        }
    }, [travelMode, isNavigating, userLoc, calculateRoute]);

    // Draw/Refresh User GPS dot dynamically
    const updateUserMarker = (pos: [number, number]) => {
        if (!mapRef.current) return;

        if (userMarkerRef.current) {
            userMarkerRef.current.setLatLng(pos);
        } else {
            const userIcon = L.divIcon({
                html: `
                    <div style="background-color: #2563eb; border-radius: 50%; width: 18px; height: 18px; border: 3px solid white; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.4);"></div>
                `,
                className: 'custom-user-icon',
                iconSize: [18, 18],
                iconAnchor: [9, 9]
            });
            userMarkerRef.current = L.marker(pos, { icon: userIcon }).addTo(mapRef.current);
        }
    };

    // Cleanup watcher completely on unmount
    useEffect(() => {
        return () => {
            if (watcherRef.current !== null) {
                navigator.geolocation.clearWatch(watcherRef.current);
            }
        };
    }, []);

    return (
        <>
            {/* Base Map Container */}
            <div ref={mapContainerRef} className="absolute inset-0 w-full h-full z-0" style={{ backgroundColor: '#e5e7eb' }} />

            {/* Custom overlays over leaflet map */}
            <style jsx global>{`
                @keyframes ping {
                    75%, 100% {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
                .leaflet-routing-container {
                    display: none !important;
                }
                .leaflet-control-zoom {
                    border: none !important;
                    box-shadow: 0 4px 14px rgba(0,0,0,0.15) !important;
                    border-radius: 12px !important;
                    overflow: hidden;
                }
                .leaflet-control-zoom a {
                    color: #111 !important;
                    background: white !important;
                    transition: all 0.2s !important;
                }
                .leaflet-control-zoom a:hover {
                    background: #f4f4f5 !important;
                }
            `}</style>

            {/* Initial Info Window Overlay */}
            <AnimatePresence>
                {mapLoaded && showTooltip && !isNavigating && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[400] mt-10 pointer-events-none w-full flex justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                            transition={{ duration: 0.3 }}
                            className="backdrop-blur-md shadow-2xl rounded-2xl p-6 w-full max-w-[320px] pointer-events-auto border border-black/10"
                            style={{ backgroundColor: 'rgba(255, 255, 255, 0.96)' }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-[#111111] text-white p-2.5 rounded-xl shadow-sm">
                                    <MapPin size={22} className="text-red-500" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-[#111111] tracking-tight leading-tight">IPCOM</h3>
                                    <p className="text-xs font-bold uppercase text-neutral-500 tracking-wider">Technologies</p>
                                </div>
                            </div>

                            <div className="text-xs font-medium text-neutral-600 mb-5 bg-neutral-100 p-3 rounded-xl flex items-start gap-2.5 leading-relaxed">
                                <MapIcon size={16} className="shrink-0 mt-0.5 text-neutral-500" />
                                <div>
                                    <strong className="text-neutral-900 font-semibold block">Gollagul Tower, Office #1204</strong>
                                    Haile Gebreselasie Ave, Bole Sub City, Addis Ababa
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <button
                                    onClick={startNavigation}
                                    className="w-full bg-[#111111] hover:bg-black transition-colors duration-300 text-white text-sm font-semibold py-3 rounded-xl flex items-center justify-center gap-2 group cursor-pointer shadow-md"
                                >
                                    <Navigation size={16} color="white" className="group-hover:translate-x-0.5 transition-transform" />
                                    Get Directions
                                </button>

                                <a
                                    href={GOOGLE_MAPS_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 transition-colors duration-200 text-xs font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 no-underline"
                                >
                                    <ExternalLink size={14} />
                                    Open in Google Maps
                                </a>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Live Navigation UI Overlays */}
            <AnimatePresence>
                {isNavigating && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 30 }}
                        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[400] w-[90%] max-w-[400px] backdrop-blur-md shadow-2xl rounded-3xl p-5 border border-black/10"
                        style={{ backgroundColor: 'rgba(255, 255, 255, 0.96)' }}
                    >
                        {/* Quick Error Readout */}
                        {errorMsg && (
                            <div className="mb-4 bg-red-50 text-red-600 p-3 rounded-xl text-xs font-medium flex items-start gap-2 border border-red-100">
                                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                                <div>
                                    <p>{errorMsg}</p>
                                    <a
                                        href={GOOGLE_MAPS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-red-700 font-bold underline mt-1"
                                    >
                                        Open in Google Maps <ExternalLink size={12} />
                                    </a>
                                </div>
                            </div>
                        )}

                        {/* Mode Selectors */}
                        <div className="flex bg-neutral-100 p-1 rounded-2xl mb-4">
                            <button
                                onClick={() => setTravelMode('DRIVING')}
                                className={`flex-1 py-2 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${travelMode === 'DRIVING' ? 'bg-white shadow-sm text-black' : 'text-neutral-500 hover:text-black'}`}
                            >
                                <Car size={16} /> Drive
                            </button>
                            <button
                                onClick={() => setTravelMode('WALKING')}
                                className={`flex-1 py-2 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${travelMode === 'WALKING' ? 'bg-white shadow-sm text-black' : 'text-neutral-500 hover:text-black'}`}
                            >
                                <Footprints size={16} /> Walk
                            </button>
                        </div>

                        {/* Status Dashboard */}
                        {routeInfo ? (
                            <div className="flex items-center justify-between mb-3 px-2">
                                <div className="flex flex-col">
                                    <span className="text-3xl font-extrabold text-black tracking-tight">{routeInfo.duration}</span>
                                    <span className="text-xs font-semibold text-neutral-500">{routeInfo.distance} ━ Live ETA</span>
                                </div>
                                <div className="animate-pulse bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5">
                                    <Activity size={12} />
                                    TRACKING
                                </div>
                            </div>
                        ) : (
                            !errorMsg && (
                                <div className="flex items-center justify-center py-5 text-neutral-500 gap-2">
                                    <Clock className="animate-spin text-neutral-700" size={18} />
                                    <span className="text-sm font-medium">Calculating optimal route...</span>
                                </div>
                            )
                        )}

                        <div className="flex items-center gap-2 mt-2">
                            <a
                                href={GOOGLE_MAPS_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-1.5 text-xs transition-colors duration-200 no-underline shadow-sm"
                            >
                                <ExternalLink size={14} />
                                Google Maps
                            </a>

                            <button
                                onClick={stopNavigation}
                                className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold py-3 rounded-xl flex items-center justify-center gap-1.5 text-xs transition-colors duration-200 cursor-pointer"
                            >
                                <XCircle size={16} />
                                End Nav
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
