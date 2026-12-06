import React from 'react';
import Header from './Header';
import Footer from './Footer';

const h3Style = { fontSize: '1.1rem', fontWeight: '700', marginTop: '1rem', color: 'var(--text-main)', scrollMarginTop: '120px' };
const linkStyle = { color: 'var(--bg-dark-green)', textDecoration: 'underline' };
const A = ({ href, children }) => <a href={href} style={linkStyle}>{children || href}</a>;

const PolicyPage = ({ onOpenModal }) => {
  return (
    <div className="app-container">
      <Header onOpenModal={onOpenModal} />
      <main style={{ paddingTop: '120px', paddingBottom: '40px', minHeight: 'calc(100vh - 200px)', backgroundColor: 'white' }}>
        <div className="container" style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'left', color: 'var(--text-main)', padding: '0 1.5rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.75rem' }}>
            Privacy Policy and Personal Data Processing
          </h1>
          <p style={{ marginBottom: '2rem', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
            Version of December 6, 2026. This is a translation of the Russian version (<A href="https://res-expo.com/policy" />). In case of discrepancies, the Russian version prevails.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', lineHeight: '1.6', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
            <p>
              This privacy and personal data processing policy (the "Policy") governs the processing and use of personal and other data by BUSINESSFIRST Limited Liability Partnership, BIN 250740000431, legal address: Republic of Kazakhstan, Astana, Yesil district, Syganak Street, building 47, non-residential premises 157, e-mail: <A href="mailto:office@res-expo.com">office@res-expo.com</A>, phone: +7 775 026 66 88 (the "Operator"). The current version of the Policy is permanently available on the Internet at: <A href="https://res-expo.com/policy" /> (English version: <A href="https://res-expo.com/en/policy" />).
            </p>
            <p>
              By providing personal and other data to the Operator through the Services, the User confirms their consent to the use of such data under the terms of this Policy.
            </p>
            <p>
              If the User does not agree with the terms of this Policy, the User must stop using the Services.
            </p>
            <p>
              The User's start of use of the Services constitutes unconditional acceptance of this Policy.
            </p>

            <h3 style={h3Style}>1. TERMS</h3>
            <p>1.1. Services — the website <A href="https://res-expo.com/" />, the platform <A href="https://businessfirst.app/" /> (including subdomains, in particular the exhibitor's personal account), as well as correspondence with the Operator via WhatsApp at +7 775 026 66 88 and by e-mail.<br/>
              All exclusive rights to the website, the platform and their individual elements (including software and design) belong to the Operator in full. The transfer of exclusive rights to the User is not the subject of this Policy.<br/>
              1.2. User — a person using the Services.<br/>
              1.3. Legislation — the current legislation of the Republic of Kazakhstan.<br/>
              1.4. Law — Law of the Republic of Kazakhstan No. 94-V of May 21, 2013 "On Personal Data and Their Protection".<br/>
              1.5. Personal Data — the User's personal data that the User provides when registering, filling in forms, corresponding with the Operator or otherwise using the Services.<br/>
              1.6. Data — other data about the User (not covered by the definition of Personal Data).<br/>
              1.7. Registration — completion by the User of the Registration Form in the Services by providing the required information and, where necessary, scanned documents.<br/>
              1.8. Registration Form — a form in the Services that the User must complete in order to use the Services in full.<br/>
              1.9. Service(s) — services provided by the Operator under an agreement, including participation in and attendance of the RES+ EXPO exhibition.
            </p>

            <h3 style={h3Style}>2. COLLECTION AND PROCESSING OF PERSONAL DATA</h3>
            <p>2.1. The Operator collects and stores only the Personal Data necessary for providing the Services and interacting with the User.<br/>
              2.2. Personal Data may be used for the following purposes:<br/>
              2.2.1 providing the Services to the User;<br/>
              2.2.2 identifying the User;<br/>
              2.2.3 interacting with the User;<br/>
              2.2.4 sending the User advertising materials, information and requests;<br/>
              2.2.5 conducting statistical and other research;<br/>
              2.2.6 preparing commercial proposals, contracts, invoices and other documents related to participation in the exhibition;<br/>
              2.2.7 responding to enquiries, including via WhatsApp, and sending notifications about bookings, payment deadlines and preparation for the exhibition;<br/>
              2.2.8 issuing passes and lists for the exhibition venue.<br/>
              2.3. The Operator processes, among others, the following data:<br/>
              2.3.1 surname, first name and patronymic;<br/>
              2.3.2 e-mail address;<br/>
              2.3.3 phone number (including mobile);<br/>
              2.3.4 name, BIN/registration number, address and bank details of the organization the User represents; full name, position and basis of authority of the signatory;<br/>
              2.3.5 data required to prepare contracts, invoices and documents on participation in the exhibition;<br/>
              2.3.6 when corresponding via WhatsApp: phone number, WhatsApp profile name, message content and files sent (documents, photos, voice messages);<br/>
              2.3.7 data of the exhibitor's employees and representatives provided by the User for badges, passes and build-up lists: full name, position, IIN or identity document number. The User confirms that they have obtained these persons' consent to the transfer of their data to the Operator;<br/>
              2.3.8 technical data: IP address, browser information, cookies required for the Services to work and for logging in to the personal account.<br/>
              2.4. The User may not enter personal data of third parties in the Services (except when representing the interests of such persons with documentary evidence of their consent, and except for the case in clause 2.3.7).<br/>
              2.5. The website res-expo.com uses cookies, including the LinkedIn Insight Tag analytics tool, to measure advertising effectiveness. The User can disable or delete cookies in their browser settings; some features of the Services may then not work correctly.
            </p>

            <h3 style={h3Style}>3. WHATSAPP CORRESPONDENCE AND THE AUTOMATED ASSISTANT</h3>
            <p>3.1. If the User writes to the Operator via WhatsApp, messages are transmitted through the WhatsApp Business Platform (Meta Platforms, Inc. and its affiliates) and stored on the Operator's server.<br/>
              3.2. Some replies may be generated by an automated assistant (an artificial intelligence-based program) that answers questions about the exhibition and helps choose a stand and prepare a commercial proposal and documents. Amounts, prices and contract terms are taken only from the Operator's system. The User may ask to be connected with a manager at any time.<br/>
              3.3. To generate replies, the content of the correspondence may be transferred to an artificial intelligence service provider solely for this purpose, without the right to use it for any other purpose.<br/>
              3.4. To stop receiving messages from the Operator in WhatsApp, simply write "STOP" (or «СТОП») or tell a manager.
            </p>

            <h3 style={h3Style}>4. PROCEDURE FOR PROCESSING PERSONAL AND OTHER DATA</h3>
            <p>4.1. The Operator undertakes to use Personal Data in accordance with Law of the Republic of Kazakhstan No. 94-V of May 21, 2013 "On Personal Data and Their Protection" and the Operator's internal documents.<br/>
              4.2. The confidentiality of the User's Personal Data and other Data is maintained, except where such data is publicly available.<br/>
              4.3. The Operator's main personal data database is located in the Republic of Kazakhstan. When the website res-expo.com operates and receives applications through its forms, when corresponding via WhatsApp and when using the automated assistant, data may be transferred outside the Republic of Kazakhstan (cross-border transfer) to the extent necessary for these purposes. Cross-border transfer is carried out in the manner and under the conditions provided for by the Law. By submitting a form on the website or starting correspondence with the Operator via WhatsApp, the User consents to such transfer.<br/>
              4.4. The Operator may transfer the User's Personal Data and Data without the User's consent to:<br/>
              4.4.1 state authorities, including inquiry and investigation bodies, and local self-government bodies upon their reasoned request;<br/>
              4.4.2 in other cases expressly provided for by the current legislation of the Republic of Kazakhstan.<br/>
              4.5. The Operator may transfer Personal Data and Data to third parties not listed in clause 4.4 if the User has consented to this or if the transfer is necessary for the User's use of the Services or for providing the Services to the User. Such parties are:<br/>
              — Meta Platforms, Inc. (WhatsApp) — message delivery;<br/>
              — the hosting provider of the Operator's server (Republic of Kazakhstan) — data storage;<br/>
              — an artificial intelligence service provider — generating the automated assistant's replies;<br/>
              — Vercel Inc. (USA) — hosting the website res-expo.com and receiving applications through the website forms;<br/>
              — Google (Google Workspace) — the Operator's e-mail and storage of applications submitted through the website forms;<br/>
              — Bitrix24 (CRM system) — recording applications and working with exhibitors;<br/>
              — Telegram — notifying the Operator's staff of new applications;<br/>
              — LinkedIn — analytics and measuring advertising effectiveness (clause 2.5);<br/>
              — the exhibition venue administration (IEC "EXPO", Astana) — lists for passes, badges and build-up;<br/>
              — banks and payment institutions — processing payments.<br/>
              4.6. The Operator carries out automated processing of Personal Data and Data.
            </p>

            <h3 style={h3Style}>5. RETENTION PERIOD</h3>
            <p>5.1. Personal Data is stored for as long as necessary for the purposes of processing, but no longer than 3 (three) years after the end of the last exhibition in which the User participated (if the User did not participate in an exhibition — after the User's last contact with the Operator), unless a longer period is required by the legislation of the Republic of Kazakhstan (for example, for accounting documents and contracts).<br/>
              5.2. Data of the exhibitor's employees and representatives (clause 2.3.7) is stored within the general retention period specified in clause 5.1.<br/>
              5.3. After the retention period expires, Personal Data is destroyed or anonymized.
            </p>

            <h3 id="delete" style={h3Style}>6. USER RIGHTS AND DATA DELETION</h3>
            <p>6.1. The User has the right to request information about their personal data, its correction, blocking or deletion, and to withdraw consent to processing.<br/>
              6.2. To do so, send a request to <A href="mailto:office@res-expo.com">office@res-expo.com</A> with the subject "Personal data", stating the name, phone number and/or e-mail address used when contacting the Operator.<br/>
              6.3. The Operator responds to the request within the time limits established by the Law.<br/>
              6.4. Upon deletion, WhatsApp correspondence and personal account data are deleted from the Operator's systems, except for information that the Operator is required to keep by law (contracts, invoices, payment documents).
            </p>

            <h3 style={h3Style}>7. PERSONAL DATA PROTECTION</h3>
            <p>7.1. The Operator properly protects Personal and other data in accordance with the Legislation and takes necessary and sufficient organizational and technical measures to protect Personal Data.<br/>
              7.2. The protection measures applied make it possible, among other things, to protect Personal Data from unlawful or accidental access, destruction, modification, blocking, copying, distribution, and other unlawful actions of third parties.
            </p>

            <h3 style={h3Style}>8. OTHER PROVISIONS</h3>
            <p>8.1. This Policy and the relations between the User and the Operator arising in connection with its application are governed by the law of the Republic of Kazakhstan.<br/>
              8.2. All disputes arising from this Policy shall be resolved in accordance with the current legislation at the place of registration of the Operator. Before going to court, the User must comply with the mandatory pre-trial procedure and send the Operator a written claim. The response period for a claim is 30 (thirty) business days.<br/>
              8.3. If one or more provisions of the Policy are found invalid or unenforceable for any reason, this does not affect the validity or applicability of the remaining provisions.<br/>
              8.4. The Operator may change the Policy (in whole or in part) at any time unilaterally without prior agreement with the User. All changes take effect from the moment the Policy is posted at the address indicated at the beginning of the Policy.<br/>
              8.5. The User undertakes to monitor changes to the Policy independently by reviewing the current version.<br/>
              8.6. All suggestions or questions regarding this Policy should be sent by e-mail to <A href="mailto:office@res-expo.com">office@res-expo.com</A> or by phone +7 775 026 66 88 (including WhatsApp).
            </p>
          </div>
        </div>
      </main>
      <Footer onOpenModal={onOpenModal} />
    </div>
  );
};

export default PolicyPage;
