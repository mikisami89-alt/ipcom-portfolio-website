'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'en' | 'am';

type Ctx = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<Ctx>({
  language: 'en',
  setLanguage: () => { },
  t: (k) => k,
});

const translations: Record<Language, Record<string, string>> = {
  en: {
    nav_home: 'Home',
    nav_about: 'About',
    nav_services: 'Services',
    nav_contact: 'Contact',
    hero_title: 'WE ARE IPCOM',
    hero_sub: 'We deliver technology with elegance.',
    // Header / Dropdown / Aria
    lang_en: 'English',
    lang_am: 'Amharic',
    aria_language: 'Language selection',
    aria_login: 'Login',
    aria_open_menu: 'Open menu',
    aria_close_menu: 'Close menu',
    // Home content
    home_intro_p1:
      'Education, Enterprise, Government, Banking and Finance, Service providers now have a reliable local technology partner which is right for their needs. Our goal is to revolutionize the performance of the ICT through our first class professional services.',
    home_main_services_intro: 'One Partner Complete ICT Solutions',
    // Services (section component)
    services_title: 'OUR SERVICES',
    svc_cat_infrastructure: 'INFRASTRUCTURE',
    svc_cat_connectivity: 'CONNECTIVITY',
    svc_cat_compute: 'COMPUTE',
    svc_cat_collaboration: 'COLLABORATION',
    svc_cat_protection: 'PROTECTION',
    svc_cat_efficiency: 'EFFICIENCY',
    svc_cat_reliability: 'RELIABILITY',
    svc_title_data_center: 'Data Center',
    svc_title_core_networking: 'Core Networking',
    svc_title_virtualization: 'Virtualization',
    svc_title_unified_comm: 'Unified Communication',
    svc_title_safety_security: 'Safety & Security',
    svc_title_performance: 'Performance Optimization',
    svc_title_it_support: 'IT Support Services',
    svc_desc_data_center:
      'Power and cooling optimization, racks, structured cabling, and security systems to maximize server impact.',
    svc_desc_core_networking:
      'Resilient enterprise LAN and WLAN infrastructure ensuring availability, flexibility, and security.',
    svc_desc_virtualization:
      'Harness the power of virtualization to reduce operational costs and improve automation.',
    svc_desc_unified_comm:
      'Richer, consolidated communication and collaboration experience through IP telephony.',
    svc_desc_safety_security:
      'Comprehensive surveillance and security solutions protecting staff, customers, and assets.',
    svc_desc_performance:
      'Improving end-to-end performance, availability, and security of applications and services.',
    svc_desc_it_support:
      'Proactive approach to reduce risk by identifying problems before they arise.',
    svc_title_building_automation: 'Building Automation Systems',
    svc_title_smart_systems: 'Smart Classroom Solutions',
    svc_title_consulting: 'Technology Consulting',
    // Services page header
    services_page_title: 'OUR SERVICES',
    services_page_sub: 'One Partner Complete ICT Solutions',
    services_page_intro:
      'We offer a complete life-cycle of services, including IT Supply Chain Services, Professional Services, Support and Managed Services, and IT Outsourcing Services across a comprehensive range of networking.',
    click_for_details: 'Click for details',
    core_values_title: 'CORE VALUES',
    cv_quality_title: 'QUALITY',
    cv_quality_desc:
      'We are committed to delivering reliable, high-performance data center solutions with strict quality standards at every stage.',
    cv_innovation_title: 'INNOVATION',
    cv_innovation_desc:
      'We embrace modern technologies and continuously improve our solutions to meet evolving industry demands.',
    cv_customer_title: 'CUSTOMER FOCUS',
    cv_customer_desc:
      'We prioritize client needs, building long-term relationships through trust, transparency, and tailored solutions.',
    cv_integrity_title: 'INTEGRITY',
    cv_integrity_desc:
      'We operate with honesty, accountability, and professionalism in every project and partnership.',
    cv_teamwork_title: 'TEAMWORK',
    cv_teamwork_desc:
      'We believe in collaboration, combining expertise and skills to deliver efficient and successful outcomes.',
    svc_dc_p1:
      "You need a data center that keeps up with today's pace of business making.",
    svc_dc_p1_ext:
      "Our expertise in data centers facilities, including power and cooling optimization, Rack and Cabinets, PDUs, DCIMs, Aisle containments, structured cabling, Safety and Security Systems, allow you to maximize the impact of your server, storage and virtualization projects.",
    svc_dc_p2:
      'By Using Modular Data Center, protect on-premise business applications, roll out and implement software defined data centers, simplify and speed up planning, designing and building your data center, Optimize costs and performance, secure critical applications and your most valuable data, monitor, automate and control your entire data center physical infrastructure with integrated DCIM.',
    svc_core_p1:
      'IPCOM sees core Network Infrastructure as the platform for all your business functions and communications.',
    svc_core_p2:
      'We provide a powerful point of differentiation through availability, flexibility, scalability, performance, and security.',
    svc_core_p3:
      'We can help you Design, Integrate, Manage and Secure resilient enterprise LAN and WLAN Infrastructure.',
    svc_virt_p1:
      'Today Virtualization has become strategy of IT leaders. It is no more cost savings and the containment of CAPEX and OpEX.',
    svc_virt_p2:
      'Virtualization improves business continuity and resilience, and can assist you in disaster recovery preparations.',
    svc_virt_p3:
      'We can help you harness the power of virtualization to reduce operational costs and improve automation.',
    svc_virt_p4:
      'Virtualization is also moving beyond the server and storage domains.',
    svc_virt_p5:
      "Desktop virtualization is on the fast track to mainstream adoption. Desktop virtualization help you manage device proliferation and operate more effectively and securely in today's mobile, user-centric workspace.",
    svc_uc_p1:
      'Our business understands the value of providing employees with a richer, more consolidated communication and collaboration experience. That\'s why a move towards IP telephony (IPT) forms the foundation of your unified communications and collaboration strategy.',
    svc_uc_p2:
      'Migrating from a distributed, legacy telephony infrastructure to a more integrated, user-centric model abounds with pitfalls. Optimal design, effective deployment, security, user adoption and management are all crucial.',
    svc_sec_p1:
      'Surveillance is not just about protecting your assets from threats. Keeping staff and customers safe is important too and security solutions need to provide the detail required seeing things clearly.',
    svc_sec_p2:
      'Surveillance system can be used to remotely monitor property and deter vandalism.',
    svc_sec_p3:
      'A sophisticated, built-in motion detection system can generate an alarm, which automatically transmits images to security operators giving them accurate, up-to-the minute information upon which to base their decisions.',
    svc_perf_p1:
      'Improving the end-to-end performance, availability and security of applications and services across communication networks.',
    svc_perf_p2:
      'Our data center optimization teams can assist you with data center planning, rationalization, migration, and management across on-premise, hosted, and cloud environments.',
    svc_perf_p3:
      'We ensure that your business continuity isn’t interrupted and that your most precious asset – your data – isn’t lost.',
    svc_support_p1:
      "You can't afford to run the risk of system failure that impacts on productivity of your business. Our proactive approach reduces risk by identifying problems before they arise.",
    svc_support_p2:
      'We provide annual maintenance support contract for Data Center Power, Cooling, Fire Alarm, Network Infrastructure, Compute and Storage Server Infrastructure.',
    svc_building_p1:
      'Voice and Data Network, Fire Alarm and Fire Suppression Systems, Access Control and Video Surveillance Solutions, Public addressing, digital signage, water and energy saving technologies, keep your pace with Internet of Things (IoT).',
    svc_smart_p1:
      'SMART Class Room Solutions provide more interactive alternatives to traditional teaching.',
    svc_smart_p2:
      'The SMART as whole brings flexibility to learning and makes the learning ubiquitous.',
    svc_smart_p3:
      'We supply, install, educate and support SMART classrooms.',
    svc_consult_p1:
      'Technology advisory services help clients to leverage their technology infrastructure and align technology to their business goals.',
    svc_consult_p2:
      'We can help you choose the right solution that suits and scales with your business growth and assist in consolidating existing platforms.',
    // Our Process
    process_title: 'OUR PROCESS',
    step_meet: 'MEET & CONSULT',
    step_meet_detail:
      'Initial consultation to understand client requirements, project scope, site conditions, and business objectives.',
    step_design: 'DESIGN',
    step_design_detail:
      'Engineering and design of the data center solution including layouts, power, cooling, network, and infrastructure planning.',
    step_implement: 'IMPLEMENT',
    step_implement_detail:
      'Deployment and installation of all data center components, systems integration, testing, and commissioning.',
    step_train: 'TRAIN',
    step_train_detail:
      'Operational training for client staff covering system usage, maintenance procedures, and best practices.',
    step_support: 'SUPPORT',
    step_support_detail:
      'Ongoing technical support, maintenance services, monitoring, and lifecycle management.',
    // About
    about_intro_paragraph:
      'Education, Enterprise, Government, Banking and Finance, and Service Providers now have a reliable local technology partner that is right for their needs. Our goal is to revolutionize ICT performance through first-class professional services.',
    about_strengths: 'OUR STRENGTHS',
    about_experience: 'EXPERIENCE',
    about_business_sector: 'BUSINESS SECTOR',
    bar_smart_solutions: 'SMART SOLUTIONS',
    bar_data_center_solutions: 'DATA CENTER SOLUTIONS',
    bar_network_infra: 'NETWORK INFRASTRUCTURE SOLUTION',
    bar_unified_comm: 'UNIFIED COMMUNICATIONS',
    bar_erp: 'ERP IMPLEMENTATIONS',
    bar_consultancy: 'CONSULTANCY',
    bar_customer_support: 'CUSTOMER SUPPORT',
    sector_education: 'EDUCATION',
    sector_industry: 'INDUSTRY',
    sector_health: 'HEALTH',
    sector_banking: 'BANKING AND FINANCE',
    sector_government: 'GOVERNMENT',
    year_2010: '2010',
    tl_building_automation: 'Building Automation',
    tl_data_center: 'Data Center',
    tl_system_integration: 'System Integration',
    tl_complete_ict: 'Complete ICT',
    // Contact
    contact_hero_title: 'Contact Us',
    contact_hero_sub: 'Everything starts with a conversation',
    contact_title: "LET'S WORK TOGETHER",
    contact_intro:
      'We evaluate our deliverable against how much value we bring to our customers.',
    address_line1: 'Haile Gebreselasie Avenue, Bole Sub City',
    address_line2: 'Gollagul Tower, Office#. 1204',
    address_city: 'Addis Ababa, Ethiopia',
    placeholder_name: 'Name',
    placeholder_email: 'Email',
    placeholder_message: 'Message',
    send_message: 'SEND MESSAGE',
    footer_rights: 'All rights reserved.',
    // Projects
    projects_title: 'Projects',
    projects_intro:
      'Explore our portfolio of successful implementations across various industries, showcasing our commitment to quality and modular design.',
    // Testimonials
    testimonials_title: 'What Our Customers Say',
    tm_zemen_client: 'Zemen Bank',
    tm_zemen_text:
      'IPCOM has partnered with our bank in different projects for Data Center Upgrade. We are very happy with Implementation and Support services.',
    tm_gondar_client: 'University of Gondar',
    tm_gondar_text:
      'We have received best quality professional services and solution. We are glad to have partnered with IPCOM.',
    tm_aau_client: 'Addis Ababa University',
    tm_aau_text:
      'The University is impressed with project management efficiency and quality of implementation IPCOM has demonstrated.',
    // Process run section
    process_run_title: 'RUN PROCESS',
    process_run_sub: 'How we turn ideas into reality.',
    // Brand / Aria
    brand_aria: 'IPCOM Technologies',
    brand_suffix: 'Technologies',
    // Scroll aria
    aria_scroll_top: 'Scroll to top',
    // Collaboration belief
    collab_headline: 'IPCOM believes in a collaborative environment',
    collab_sub:
      'We credit our efficiency to our team for the best of quality design and build approach, integrated project management, and support services.',
    // Metadata
    meta_title: 'IPCOM Technologies | Go Modular',
    meta_description: 'Business critical environments designed for the future.',
    // Contact Connections
    connections_section_title: 'Connect With Us',
    connections_section_sub: 'Choose your preferred communication channel',
    conn_whatsapp_name: 'WhatsApp',
    conn_whatsapp_desc: 'Chat with our team',
    conn_telegram_name: 'Telegram',
    conn_telegram_desc: 'Message us on Telegram',
    conn_email_name: 'Email',
    conn_email_desc: 'Send us an email',
    conn_phone_name: 'Phone',
    conn_phone_desc: 'Speak to an expert',
    conn_linkedin_name: 'LinkedIn',
    conn_linkedin_desc: 'Visit our profile',
  },
  am: {
    nav_home: 'መነሻ',
    nav_about: 'ስለ እኛ',
    nav_services: 'አገልግሎቶች',
    nav_contact: 'አግኙን',
    hero_title: 'እኛ IPCOM ነን',
    hero_sub: 'ቴክኖሎጂን በቅንጅት እናቀርባለን።',
    lang_en: 'እንግሊዝኛ',
    lang_am: 'አማርኛ',
    aria_language: 'ቋንቋ ምርጫ',
    aria_login: 'መግባት',
    aria_open_menu: 'ሜኑን ክፈት',
    aria_close_menu: 'ሜኑን ዝጋ',
    home_intro_p1:
      'ትምህርት፣ ድርጅት፣ መንግሥት፣ ባንክና ፋይናንስ እና አገልግሎት አቅራቢዎች ለፍላጎታቸው ተስማሚ የሆነ አካባቢ ቴክኖሎጂ አጋር አሁን አላቸው። ዓላማችን የICTን አፈጻጸም በፈረስ-ክፍል ሙያዊ አገልግሎቶች ማሻሻል ነው።',
    home_main_services_intro: 'አንድ አጋር ሙሉ የICT መፍትሄዎች',
    services_title: 'አገልግሎቶቻችን',
    svc_cat_infrastructure: 'መሠረተ አቀማመጥ',
    svc_cat_connectivity: 'ግንኙነት',
    svc_cat_compute: 'ኮምፒዩት',
    svc_cat_collaboration: '協 ኮላቦሬሽን',
    svc_cat_protection: 'መጠበቂያ',
    svc_cat_efficiency: 'ብቃት',
    svc_cat_reliability: 'ታማኝነት',
    svc_title_data_center: 'የዳታ ማእከል',
    svc_title_core_networking: 'ኮር ኔትወርክ',
    svc_title_virtualization: 'ቪርቹዋላይዜሽን',
    svc_title_unified_comm: 'የተዋጊ ኮሙኒኬሽን',
    svc_title_safety_security: 'ደህንነት እና ዋስትና',
    svc_title_performance: 'የአፈጻጸም ማሻሻያ',
    svc_title_it_support: 'የIT ድጋፍ አገልግሎቶች',
    svc_title_building_automation: 'የሕንፃ አውቶሜሽን ስርዓቶች',
    svc_title_smart_systems: 'ዘመናዊ የክፍል መፍትሄዎች',
    svc_title_consulting: 'የቴክኖሎጂ ማማከር',
    svc_desc_data_center:
      'ኃይል እና ቀዝቃዛ ማስተካከያ፣ ራክስ፣ የተዋቀሩ ኬብሎች እና ደህንነት ስርዓቶች የአገልግሎት አፈጻጸምን ለማበረታታት።',
    svc_desc_core_networking:
      'ታማኝ የሆነ ድር አቀማመጥ (LAN/WLAN) በተደጋጋሚነት፣ ተስማሚነት እና ደህንነት የሚሰጥ።',
    svc_desc_virtualization:
      'ወጪ ለማሳነስ እና ማዘጋጀትን ለማሻሻል የቪርቹዋላይዜሽን ኃይልን መጠቀም።',
    svc_desc_unified_comm:
      'በIP ቴሌፎኒ በኩል የተዋጊ ኮሙኒኬሽን ተሞላ የተሻሻለ ልማድ።',
    svc_desc_safety_security:
      'ሰራተኞችን እና ደንበኞችን የሚጠብቁ የክትትል እና የደህንነት መፍትሄዎች።',
    svc_desc_performance:
      'የመተግበሪያዎች እና አገልግሎቶች አፈጻጸም፣ ተገኝነት እና ደህንነት ማሻሻያ።',
    svc_desc_it_support:
      'ችግኝ ከመደረሱ በፊት ለመለየት ቀዳሚ መንገድ።',
    services_page_title: 'አገልግሎቶቻችን',
    services_page_sub: 'አንድ አጋር ሙሉ የICT መፍትሄዎች',
    services_page_intro:
      'ከሰንሰለት እቃ አቅርቦት፣ ሙያዊ አገልግሎት፣ ድጋፍ እና የተቆጣጠሩ አገልግሎቶች እስከ IT አውጪ አገልግሎቶች ድረስ ሙሉ የአገልግሎት ዑደት እናቀርባለን።',
    click_for_details: 'ዝርዝር ይመልከቱ',
    core_values_title: 'ዋጋ እሴቶች',
    cv_quality_title: 'ጥራት',
    cv_quality_desc:
      'በሁሉም ደረጃ ከፍተኛ የጥራት መመሪያዎችን በመከተል ታማኝ እና ከፍተኛ አፈጻጸም ያላቸው መፍትሄዎችን እናቀርባለን።',
    cv_innovation_title: 'ኢኖቬሽን',
    cv_innovation_desc:
      'ዘመናዊ ቴክኖሎጂዎችን እንጠቀማለን እና መፍትሄዎቻችንን ከኢንዱስትሪ ግፊቶች ጋር በመጣመር በቀጥታ እናሻሻላለን።',
    cv_customer_title: 'የደንበኛ መረጋጋት',
    cv_customer_desc:
      'የደንበኛ ፍላጎቶችን እንቀድማለን፣ በእምነት እና በግልፅነት ረጅም ጊዜ ግንኙነቶችን እናቋቋማለን።',
    cv_integrity_title: 'ታማኝነት',
    cv_integrity_desc:
      'በሁሉም ፕሮጀክት እና በግንኙነት ግልጽነትን እና ሙያዊነትን እንጠብቃለን።',
    cv_teamwork_title: 'ቡድን ስራ',
    cv_teamwork_desc:
      'ልምድን እና ክህሎትን በመቀላቀል ውጤታማ ውጤቶችን ለማምጣት ትብብርን እናምናለን።',
    svc_dc_p1:
      'የዕለቱን የንግድ ፍጥነት የሚከተል የዳታ ማእከል ያስፈልግዎታል።',
    svc_dc_p1_ext:
      'በኃይል እና ቀዝቃዛ ማስተካከያ፣ ራክስ እና ካቢኔቶች፣ PDU፣ DCIM፣ አይስል ኮንቴንመንት፣ የተዋቀሩ ኬብሎች እና የደህንነት ስርዓቶች ላይ ልምዳችን የአገልግሎቶች ተፅዕኖን እንጨምራለን።',
    svc_dc_p2:
      'በሞጁላር ዳታ ማእከል በመጠቀም ክስተቶችን ይከላከሉ፣ ንድፍን እና መገንባትን ያፋጥኑ፣ ወጪን ያስቀንሱ እና አፈጻጸምን ያሻሽሉ፣ አስፈላጊ መተግበሪያዎችን እና ውሂብን ይጠብቁ፣ የአካላዊ ኢንፍስትራክቸርን በDCIM ይቆጣጠሩ።',
    svc_core_p1:
      'ዋና የኔትወርክ ኢንፍስትራክቸር የንግድ ሥራዎች መሰረት መሆኑን እናውቃለን።',
    svc_core_p2:
      'በተገኝነት፣ ተስማሚነት፣ ስኬላቢሊቲ፣ አፈጻጸም እና ደህንነት የሚለዩ መፍትሄዎችን እናቀርባለን።',
    svc_core_p3:
      'ታማኝ የቢሮ LAN/WLAN ኢንፍስትራክቸር ለመንዳት እንዲያገኙ እናደግፋለን።',
    svc_virt_p1:
      'ቪርቹዋላይዜሽን የIT መሪዎች ስትራቴጂ ሆኗል። የወጪ ቁጥጥር ብቻ አይደለም።',
    svc_virt_p2:
      'ቪርቹዋላይዜሽን የንግድ ቋሚነትን ያጠናክራል እና በድንጋጤ ማዳን ዝግጁነት ይረዳል።',
    svc_virt_p3:
      'ወጪን ለመቀነስ እና ማዘጋጀትን ለማሻሻል የቪርቹዋላይዜሽን ኃይልን እንረዳዎታለን።',
    svc_virt_p4:
      'ቪርቹዋላይዜሽን ከሰርቨር እና ከማከማቻ አካባቢ በላይ እየተራዘመ ነው።',
    svc_virt_p5:
      'ዴስክቶፕ ቪርቹዋላይዜሽን በፍጥነት ወደ መደበኛ ግብ እየገባ ነው፣ በሞባይል የተዋቀረ ስፍራ ውስጥ እንቅስቃሴን ይደግፋል።',
    svc_uc_p1:
      'ተዋጊ ኮሙኒኬሽን እና ትብብር ልማድን ለማበረታታት የIP ቴሌፎኒ ወደ መሄድ እንዳለ ዋጋ እናውቃለን።',
    svc_uc_p2:
      'ከቆይታ ቴሌፎኒ ወደ የተቀላቀለ ሞዴል መቀየር ተግዳሮቶች አሉት፣ ንድፍ፣ ትክክለኛ መፈጸም እና ደህንነት አስፈላጊ ናቸው።',
    svc_sec_p1:
      'ክትትል እሴት እንጂ ንብረት መጠበቅ ብቻ አይደለም፤ ሰራተኞች እና ደንበኞች ደህንነት አስፈላጊ ነው።',
    svc_sec_p2:
      'ክትትል ስርዓት ንብረትን ርቀት ለመቆጣጠር እና ቪንዳሊዝምን ለመከላከል ይረዳል።',
    svc_sec_p3:
      'የእንቅስቃሴ መገናኛ ሲስተም አስተላልፎ ለኦፕሬተሮች ትክክለኛ መረጃ ይሰጣል።',
    svc_perf_p1:
      'በኔትወርኮች ላይ ያሉ መተግበሪያዎች እና አገልግሎቶች አፈጻጸምን እና ተገኝነትን ማሻሻል።',
    svc_perf_p2:
      'የኦፕቲማይዜሽን ቡድናችን እቅድ፣ ማጓጓዣ እና አስተዳደር ላይ ይረዳዎታል።',
    svc_perf_p3:
      'የንግድ ቀጣይነት እንዳይቋረጥ እና ከፍተኛ ዋጋ ያለው ውሂብ እንዳይጠፋ እናረጋግጣለን።',
    svc_support_p1:
      'የስርዓት ጉድለት ለስራ ሂደት እንዳይጎዳ አይቻልም። ችግኝ ከመደረሱ በፊት እንለያለን።',
    svc_support_p2:
      'ለኃይል፣ ቀዝቃዛ፣ እሳት ማንቂያ፣ ኔትወርክ፣ ኮምፒዩት እና ማከማቻ አካባቢ ዓመታዊ የጥገና ውሎችን እናቀርባለን።',
    svc_building_p1:
      'ድምፅ እና ዳታ ኔትወርክ፣ የእሳት ማንቂያ እና ማጥፊያ፣ መዳረሻ ቁጥጥር እና ቪዲዮ ክትትል፣ ህዝብ መናገሪያ እና ዲጂታል ሳይነጅ፣ ውሃ እና ኃይል ማስቆጣጠር ከIoT ጋር መመጣጠን።',
    svc_smart_p1:
      'SMART ክፍል መፍትሄዎች ከባህላዊ አስተማሪ ዘዴዎች የተሻለ ተንቀሳቃሽ ተሞክሮ ያመጣሉ።',
    svc_smart_p2:
      'SMART እንደ አንድነት ትምህርትን ያስተናግዳል እና ይህን ተሞክሮ የተለመደ ያደርጋል።',
    svc_smart_p3:
      'SMART ክፍሎችን እናቀርባለን፣ እናገናኛለን፣ እና እንደግፋለን።',
    svc_consult_p1:
      'የቴክኖሎጂ ምክር አገልግሎቶች ቴክኖሎጂን ከንግድ ዕላማዎች ጋር እንዲጣመር ይረዳሉ።',
    svc_consult_p2:
      'ከንግድ እድገት ጋር የሚመጣ መፍትሄ እንመርጣለን እና መድረኮችን እንደጋገማለን።',
    process_title: 'ሂደታችን',
    step_meet: 'መገናኘት እና ማማከር',
    step_meet_detail:
      'የደንበኛ ፍላጎቶችን፣ የፕሮጀክት ክልልን፣ የቦታ ሁኔታን እና የንግድ ዕላማዎችን ለማረዳት መጀመሪያ ውይይት።',
    step_design: 'ንድፍ',
    step_design_detail:
      'የዳታ ማእከል መፍትሄ ንድፍ እና ኢንጅነሪንግ፣ እቅዶች፣ ኃይል፣ ቀዝቃዛ እና ኔትወርክ።',
    step_implement: 'አስፈጸም',
    step_implement_detail:
      'ክፍሎችን መጫን እና ስርዓቶችን ማጣመር እና ሙከራ፣ ማረጋገጥ።',
    step_train: 'ስ trainingነት',
    step_train_detail:
      'የስራ አሰራር ስ trainingነት፣ የስርዓት መጠቀም እና ጥገና።',
    step_support: 'ድጋፍ',
    step_support_detail:
      'ቀጣይነት ያለው የቴክኒክ ድጋፍ እና ጥገና፣ ክትትል እና የህይወት ዑደት አስተዳደር።',
    about_intro_paragraph:
      'ትምህርት፣ ድርጅት፣ መንግሥት፣ ባንክና ፋይናንስ እና አገልግሎት አቅራቢዎች ተስማሚ የሆነ አካባቢ ቴክኖሎጂ አጋር አላቸው። ዓላማችን የICTን አፈጻጸም በፈረስ-ክፍል ሙያዊ አገልግሎቶች ማሻሻል ነው።',
    about_strengths: 'ኃይሎቻችን',
    about_experience: 'ልምድ',
    about_business_sector: 'የንግድ ክፍል',
    bar_smart_solutions: 'ስማርት መፍትሄዎች',
    bar_data_center_solutions: 'የዳታ ማእከል መፍትሄዎች',
    bar_network_infra: 'የኔትወርክ መሠረተ አቀማመጥ',
    bar_unified_comm: 'የተዋጊ ኮሙኒኬሽን',
    bar_erp: 'ERP አስፈጻሚዎች',
    bar_consultancy: 'ኮንሶልታንሲ',
    bar_customer_support: 'የደንበኛ ድጋፍ',
    sector_education: 'ትምህርት',
    sector_industry: 'ኢንዱስትሪ',
    sector_health: 'ጤና',
    sector_banking: 'ባንክና ፋይናንስ',
    sector_government: 'መንግሥት',
    year_2010: '2010',
    tl_building_automation: 'የህንት አውቶማቲክ',
    tl_data_center: 'የዳታ ማእከል',
    tl_system_integration: 'የስርዓት ኢንተግሬሽን',
    tl_complete_ict: 'ሙሉ አይሲቲ',
    contact_hero_title: 'አግኙን',
    contact_hero_sub: 'ሁሉም ነገር በውይይት ይጀምራል',
    contact_title: 'እንስራ በአንድነት',
    contact_intro:
      'ለደንበኞቻችን የምንያዝ ዋጋን በመመርመር ስጦታችንን እንገምጻለን።',
    address_line1: 'ሀይሌ ግብረስላሴ መንገድ፣ ቦሌ ክ/ከተማ',
    address_line2: 'ጎላጉል ታወር፣ ቢሮ 1204',
    address_city: 'አዲስ አበባ፣ ኢትዮጵያ',
    placeholder_name: 'ስም',
    placeholder_email: 'ኢሜይል',
    placeholder_message: 'መልዕክት',
    send_message: 'መልዕክት ላክ',
    footer_rights: 'መብቶች በሙሉ የተጠበቁ ናቸው።',
    projects_title: 'ፕሮጀክቶች',
    projects_intro:
      'በክልሎች ተለዋዋጭ ተሳካ እንቅስቃሴዎቻችንን ይመልከቱ፣ በጥራት እና በሞጁላር ንድፍ የተሟላ ቁርጸ-ተንሳፋፊነታችንን ስትገልጹ።',
    meta_title: 'IPCOM ቴክኖሎጂዎች | ጎ ሞዱላር',
    meta_description: 'ለወደፊቱ የተዘጋጀ የንግድ አስፈላጊ አካባቢዎች።',
    testimonials_title: 'የደንበኞቻችን አስተያየቶች',
    tm_zemen_client: 'ዘመን ባንክ',
    tm_zemen_text:
      'IPCOM ከእኛ ጋር በዳታ ማእከል እድሳት ፕሮጀክቶች ላይ ተባብረዋል። በአፈጻጸም እና በድጋፍ አገልግሎቶች በጣም ደስተኛ ነን።',
    tm_gondar_client: 'የጎንደር ዩኒቨርሲቲ',
    tm_gondar_text:
      'ምርጥ ጥራት ያላቸው ሙያዊ አገልግሎቶችን እና መፍትሄዎችን አግኝተናል። ከIPCOM ጋር መተባበር ደስ ይላል።',
    tm_aau_client: 'አዲስ አበባ ዩኒቨርሲቲ',
    tm_aau_text:
      'በፕሮጀክት አስተዳደር ብቃት እና በፈጻሚነት ጥራት የIPCOM አፈጻጸም ዩኒቨርሲቲውን አስደንቆታል።',
    process_run_title: 'ሂደት አስኪያጅ',
    process_run_sub: 'ሀሳቦችን እንዴት ወደ እውነት እንቀይራለን።',
    brand_aria: 'IPCOM ቴክኖሎጂዎች',
    brand_suffix: 'ቴክኖሎጂዎች',
    aria_scroll_top: 'ወደ ላይ ሂድ',
    collab_headline: 'IPCOM በተባባሪ አካባቢ ያምናል',
    collab_sub:
      'በጥራት ዲዛይን እና ሕንፃ አቀራረብ፣ የተዋሃዱ ፕሮጀክት አስተዳደር እና የድጋፍ አገልግሎቶች ላይ የምናሳካው ብቃት ለቡድናችን እናጣራለን።',
    // Contact Connections
    connections_section_title: 'ከእኛ ጋር ይገናኙ',
    connections_section_sub: 'የሚመችዎትን የግንኙነት መስመር ይምረጡ',
    conn_whatsapp_name: 'ዋትስአፕ',
    conn_whatsapp_desc: 'ከቡድናችን ጋር ይወያዩ',
    conn_telegram_name: 'ቴሌግራም',
    conn_telegram_desc: 'በቴሌግራም መልዕክት ይላኩልን',
    conn_email_name: 'ኢሜይል',
    conn_email_desc: 'ኢሜይል ይላኩልን',
    conn_phone_name: 'ስልክ',
    conn_phone_desc: 'ከባለሙያ ጋር ይነጋገሩ',
    conn_linkedin_name: 'LinkedIn',
    conn_linkedin_desc: 'መገለጫችንን ይመልከቱ',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem('siteLanguage') as Language | null;
        if (saved === 'en' || saved === 'am') return saved;
      } catch { }
    }
    return 'en';
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('siteLanguage', language);
    } catch { }
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', language);
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      document.cookie = `siteLanguage=${lang}; path=/; max-age=${60 * 60 * 24 * 365}`;
    } catch { }
  };

  const t = useMemo(() => {
    return (key: string) => {
      const dict = translations[language] || {};
      const val = dict[key];
      if (val == null) {
        if (typeof window !== 'undefined') {
          console.warn('Missing translation key:', key);
        }
        return '';
      }
      return val;
    };
  }, [language]);

  const value = useMemo<Ctx>(
    () => ({ language, setLanguage, t }),
    [language, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      <div className="language-fade" key={language}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
