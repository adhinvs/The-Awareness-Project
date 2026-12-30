// Contacts shown on Get Help in Your Country. Rules: every entry is checked on the page in `source`, and `checked` is the day it was read.
// If a contact cannot be confirmed there, leave it out. [what it is for, name, action, link, note, source]
export const checked = '29 December 2026';

export default [
  {id: 'australia', name: 'Australia', me: [
    ['Emergency', 'Police, fire or ambulance', 'Call 000', 'tel:000', '', 'https://www.lifeline.org.au/'],
    ['Fraud and cybercrime', 'ReportCyber', 'Report online', 'https://www.cyber.gov.au/report-and-recover/report', 'The Australian Cyber Security Hotline, 1300 292 371, can guide you at any hour.', 'https://www.cyber.gov.au/report-and-recover/where-get-help'],
    ['Children and young people', 'Kids Helpline, ages 5 to 25', 'Call 1800 55 1800', 'tel:1800551800', 'Free, day and night.', 'https://www.kidshelpline.com.au/get-help/phone-counselling/'],
    ['Mental health', 'Lifeline', 'Call 13 11 14', 'tel:131114', 'You can also text 0477 13 11 14.', 'https://www.lifeline.org.au/'],
    ['Consumer complaints', 'Your state or territory\u2019s consumer affairs office', 'Find your office', 'https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/where-to-go-for-consumer-help', 'Consumer protection is handled state by state; this ACCC page lists each one.', 'https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/where-to-go-for-consumer-help'],
  ], work: ['Australian Cyber Security Hotline', 'Call 1300 292 371', 'tel:1300292371', 'Open day and night.', 'https://www.cyber.gov.au/report-and-recover/where-get-help'], more: '/docs/country-specific-threats-scams-resources/united-kingdom-australia-specific-scams-legal-context'},

  {id: 'canada', name: 'Canada', me: [
    ['Emergency', 'Police, fire or ambulance', 'Call 911', 'tel:911', '', 'https://crtc.gc.ca/eng/phone/911/can.htm'],
    ['Fraud and cybercrime', 'Canadian Anti-Fraud Centre', 'Call 1-888-495-8501', 'tel:18884958501', 'Monday to Friday. You can also report online.', 'https://antifraudcentre-centreantifraude.ca/report-signalez-eng.htm'],
    ['Children and young people', 'Kids Help Phone', 'Call 1-800-668-6868', 'tel:18006686868', 'Day and night. You can also text 686868.', 'https://kidshelpphone.ca/'],
    ['Online harm to a child', 'Cybertip.ca', 'Report online', 'https://cybertip.ca/en/report/', '', 'https://cybertip.ca/en/report/'],
    ['Mental health', '9-8-8 Suicide Crisis Helpline', 'Call or text 988', 'tel:988', '', 'https://988.ca/'],
    ['Consumer complaints', 'Your province or territory\u2019s consumer affairs office', 'Find your office', 'https://ised-isde.canada.ca/site/office-consumer-affairs/en/federal-provincial-and-territorial-consumer-affairs-offices', 'Consumer protection is handled province by province; this federal page lists each one.', 'https://ised-isde.canada.ca/site/office-consumer-affairs/en/federal-provincial-and-territorial-consumer-affairs-offices'],
  ], work: ['Canadian Centre for Cyber Security', 'Report a cyber incident', 'https://www.cyber.gc.ca/en/incident-management', '', 'https://www.cyber.gc.ca/en/incident-management'], more: '/docs/country-specific-threats-scams-resources/united-states-north-america-specific-scams-legal-context'},

  {id: 'european-union', name: 'European Union', me: [
    ['Emergency', 'Police, fire or ambulance', 'Call 112', 'tel:112', 'Free in every EU country.', 'https://digital-strategy.ec.europa.eu/en/policies/112'],
    ['Fraud and cybercrime', 'Your own country’s police', 'Find the reporting page', 'https://www.europol.europa.eu/report-a-crime/report-cybercrime-online', 'Europol lists the page for each EU country.', 'https://www.europol.europa.eu/report-a-crime/report-cybercrime-online'],
    ['Children and young people', 'Child helpline', 'Call 116 111', 'tel:116111', 'Works in many EU countries, but not all.', 'https://europa.eu/youreurope/citizens/travel/security-and-emergencies/emergency/faq/index_en.htm'],
    ['Consumer complaints, cross-border', 'European Consumer Centres Network', 'Find your country\u2019s centre', 'https://www.eccnet.eu/', 'Free help if you bought from a trader in another EU country, Norway or Iceland. Complain to the seller first.', 'https://www.eccnet.eu/'],
  ], work: null, workNote: 'Report to the police or the national cyber security body of the country your organisation is in.', more: '/docs/country-specific-threats-scams-resources/europe-specific-scams-legal-context'},

  {id: 'india', name: 'India', me: [
    ['Emergency', 'Police, fire or ambulance', 'Call 112', 'tel:112', '', 'https://112.gov.in/about'],
    ['Fraud and cybercrime', 'National cybercrime helpline', 'Call 1930', 'tel:1930', 'If money has gone, call as soon as you can. You can also report at cybercrime.gov.in.', 'https://i4c.mha.gov.in/ncrp.aspx'],
    ['Children and young people', 'Child Helpline', 'Call 1098', 'tel:1098', 'Day and night.', 'https://citizen.goapolice.gov.in/web/guest/children-security'],
    ['Mental health', 'Tele MANAS', 'Call 14416', 'tel:14416', 'Free, day and night, in many languages.', 'https://telemanas.mohfw.gov.in/home'],
    ['Consumer complaints', 'National Consumer Helpline', 'Call 1915', 'tel:1915', 'Day, 8am to 8pm, in 17 languages. You can also message on WhatsApp at 8800001915.', 'https://consumerhelpline.gov.in/public/'],
  ], work: ['CERT-In', 'Email incident@cert-in.org.in', 'mailto:incident@cert-in.org.in', 'Some incidents must be reported by law, so ask your legal or security team.', 'https://www.cert-in.org.in/s2cMainServlet?pageid=CONTACTUS'], more: '/docs/country-specific-threats-scams-resources/india-specific-scams-legal-context'},

  {id: 'ireland', name: 'Ireland', me: [
    ['Emergency', 'Gardaí, fire or ambulance', 'Call 112 or 999', 'tel:112', '', 'https://www2.hse.ie/mental-health/services-support/get-urgent-help/'],
    ['Fraud and cybercrime', 'An Garda Síochána', 'What to do about fraud', 'https://www.garda.ie/en/crime/fraud/', 'Report it at your local Garda station.', 'https://www.garda.ie/en/crime/fraud/i-believe-i-have-been-a-victim-of-fraud-should-i-report-this-to-an-garda-siochana-.html'],
    ['Children and young people', 'Childline', 'Call 1800 66 66 66', 'tel:1800666666', 'Free, day and night.', 'https://www.childline.ie/'],
    ['Mental health', 'Samaritans', 'Call 116 123', 'tel:116123', 'Free, at any time.', 'https://www2.hse.ie/mental-health/services-support/supports-services/'],
    ['Consumer complaints', 'Competition and Consumer Protection Commission', 'Call 01 402 5555', 'tel:014025555', 'Gives information on your rights and next steps. It cannot deal with a business for you.', 'https://www.ccpc.ie/contact-us'],
  ], work: ['National Cyber Security Centre', 'Email certreport@ncsc.gov.ie', 'mailto:certreport@ncsc.gov.ie', 'For incidents that may have a national impact.', 'https://www.ncsc.gov.ie/incidentreporting/'], more: '/docs/country-specific-threats-scams-resources/europe-specific-scams-legal-context'},

  {id: 'malaysia', name: 'Malaysia', me: [
    ['Emergency', 'Police, fire or ambulance', 'Call 999', 'tel:999', '', 'https://jknjohor.moh.gov.my/hpermai/soalan-lazim/'],
    ['Fraud and cybercrime', 'National Scam Response Centre', 'Call 997', 'tel:997', 'Call within 24 hours of the scam.', 'https://nfcc.jpm.gov.my/index.php/en/about-nsrc'],
    ['Children and families', 'Talian Kasih', 'Call 15999', 'tel:15999', 'Day and night.', 'https://www.malaysia.gov.my/en/digital-services/talian-kasih-15999-helpline'],
    ['Mental health', 'Talian HEAL', 'Call 15555', 'tel:15555', 'Not open all night. In danger, call 999.', 'https://htar.moh.gov.my/en/pengumuman-awam/661-talian-heal-15555'],
    ['Consumer complaints', 'National Consumer Complaints Centre', 'Call 03-7877 9000', 'tel:0378779000', '', 'https://www.nccc.org.my/v2/index.php/contact-us'],
  ], work: ['Cyber999, by MyCERT', 'Email cyber999@cybersecurity.my', 'mailto:cyber999@cybersecurity.my', '', 'https://www.mycert.org.my/'], more: '/docs/country-specific-threats-scams-resources/southeast-asia-gulf-specific-scams-legal-context'},

  {id: 'new-zealand', name: 'New Zealand', me: [
    ['Emergency', 'Police, fire or ambulance', 'Call 111', 'tel:111', '', 'https://www.police.govt.nz/contact-us/111-police-emergency'],
    ['Online harm and scams', 'Netsafe', 'Call 0508 638 723', 'tel:0508638723', 'You can also text “Netsafe” to 4282.', 'https://education.netsafe.org.nz/incident-support/helpline-support-and-advice'],
    ['Worried about a child', 'Oranga Tamariki', 'Call 0508 326 459', 'tel:0508326459', 'Free, day and night.', 'https://www.orangatamariki.govt.nz/worried-about-a-child-tell-us/'],
    ['Mental health', '1737', 'Text 1737', 'sms:1737', 'At any time.', 'https://1737.org.nz/'],
    ['Consumer complaints', 'Consumer Protection', 'Call 0508 426 678', 'tel:0508426678', 'Weekdays, 8:30am to 5pm. Gives advice on your rights; it cannot take up a complaint for you.', 'https://www.consumerprotection.govt.nz/contact-us/'],
  ], work: ['National Cyber Security Centre', 'Call 0800 114 115', 'tel:0800114115', 'Weekdays, 7 am to 7 pm.', 'https://www.ncsc.govt.nz/who-we-are/contact-us/'], more: null},

  {id: 'singapore', name: 'Singapore', me: [
    ['Emergency', 'Police', 'Call 999', 'tel:999', 'For an ambulance or fire, call 995.', 'https://www.police.gov.sg/'],
    ['Fraud and scams', 'ScamShield Helpline', 'Call 1799', 'tel:1799', 'Day and night, even if you are only unsure.', 'https://www.scamshield.gov.sg/'],
    ['Abuse of a child or adult', 'National Anti-Violence Helpline', 'Call 1800-777-0000', 'tel:18007770000', '', 'https://www.msf.gov.sg/what-we-do/break-the-silence'],
    ['Mental health', 'National Mindline', 'Call 1771', 'tel:1771', '', 'https://www.tinklefriend.sg/'],
    ['Consumer complaints', 'Consumers Association of Singapore (CASE)', 'Call 6277 5100', 'tel:62775100', 'Weekdays, 9am to 5pm. Visits are by appointment, so call first.', 'https://www.case.org.sg/'],
  ], work: ['SingCERT', 'Report an incident', 'https://www.csa.gov.sg/resources/singcert/cyber-aid/', '', 'https://www.csa.gov.sg/resources/singcert/cyber-aid/'], more: '/docs/country-specific-threats-scams-resources/southeast-asia-gulf-specific-scams-legal-context'},

  {id: 'united-arab-emirates', name: 'United Arab Emirates', me: [
    ['Emergency', 'Police', 'Call 999', 'tel:999', 'Ambulance 998. Fire 997.', 'https://u.ae/en/information-and-services/justice-safety-and-the-law/Safety/handling-emergencies'],
    ['Fraud and cybercrime', 'UAE government', 'See how to report online', 'https://u.ae/en/information-and-services/justice-safety-and-the-law/Safety/handling-emergencies', '', 'https://u.ae/en/information-and-services/justice-safety-and-the-law/Safety/handling-emergencies'],
    ['Violence or abuse, women and children', 'Ministry of Interior', 'Call 116111', 'tel:116111', 'Free.', 'https://u.ae/en/information-and-services/justice-safety-and-the-law/Safety/handling-emergencies'],
    ['Consumer complaints', 'Ministry of Economy and Tourism', 'Call 800 1222', 'tel:8001222', 'You can also message this number on WhatsApp.', 'https://www.moet.gov.ae/en/consumer-complaints1'],
  ], work: null, workNote: 'Report to the police in your emirate.', more: '/docs/country-specific-threats-scams-resources/southeast-asia-gulf-specific-scams-legal-context'},

  {id: 'united-kingdom', name: 'United Kingdom', me: [
    ['Emergency', 'Police, fire or ambulance', 'Call 999', 'tel:999', '', 'https://www.gov.uk/guidance/999-and-112-the-uks-national-emergency-numbers'],
    ['Fraud and cybercrime', 'Report Fraud', 'Call 0300 123 2040', 'tel:03001232040', 'Weekdays, 8 am to 8 pm, or report online. In Scotland, call the police on 101.', 'https://www.reportfraud.police.uk/reporting-a-fraud/'],
    ['Your bank, if a call feels wrong', 'Stop Scams UK', 'Call 159', 'tel:159', 'Connects you safely to most UK banks.', 'https://stopscamsuk.org.uk/our-work/159-phone-number/'],
    ['Children and young people', 'Childline', 'Call 0800 1111', 'tel:08001111', 'Free.', 'https://www.childline.org.uk/get-support/contacting-childline/'],
    ['Mental health', 'Samaritans', 'Call 116 123', 'tel:116123', 'Free, at any time.', 'https://www.samaritans.org/how-we-can-help/contact-samaritan/'],
    ['Consumer complaints', 'Citizens Advice consumer service', 'Call 0808 223 1133', 'tel:08082231133', 'Weekdays, 9am to 5pm. Welsh speakers can call 0808 223 1144.', 'https://www.citizensadvice.org.uk/consumer/get-more-help/if-you-need-more-help-about-a-consumer-issue/'],
  ], work: ['Report Fraud, for a live cyber attack', 'Call 0300 123 2040', 'tel:03001232040', 'Open day and night for organisations under attack.', 'https://www.reportfraud.police.uk/reporting-a-fraud/'], more: '/docs/country-specific-threats-scams-resources/united-kingdom-australia-specific-scams-legal-context'},

  {id: 'united-states', name: 'United States', me: [
    ['Emergency', 'Police, fire or ambulance', 'Call 911', 'tel:911', '', 'https://www.fcc.gov/general/9-1-1-and-e9-1-1-services'],
    ['Fraud', 'Federal Trade Commission', 'Report at ReportFraud.ftc.gov', 'https://reportfraud.ftc.gov/', '', 'https://reportfraud.ftc.gov/'],
    ['Cybercrime', 'FBI Internet Crime Complaint Center', 'Report at ic3.gov', 'https://www.ic3.gov/', '', 'https://www.ic3.gov/'],
    ['Missing or exploited children', 'National Center for Missing and Exploited Children', 'Call 1-800-843-5678', 'tel:18008435678', 'Day and night.', 'https://report.cybertip.org/'],
    ['Mental health', '988 Lifeline', 'Call or text 988', 'tel:988', '', 'https://988lifeline.org/'],
  ], work: ['Cybersecurity and Infrastructure Security Agency', 'Call 1-844-729-2472', 'tel:18447292472', 'Day and night.', 'https://www.cisa.gov/about/cisa-central'], more: '/docs/country-specific-threats-scams-resources/united-states-north-america-specific-scams-legal-context'},
];
