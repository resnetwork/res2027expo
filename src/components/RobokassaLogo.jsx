import React from 'react';

// Robokassa logo with a link to their site. Required next to the purchase by the Robokassa contract
// (clause 4.3.4: logo, link and payment terms visible before paying). Official file, kept in public/.
const RobokassaLogo = ({ className }) => (
  <a className={className} href="https://robokassa.kz/" target="_blank" rel="noreferrer">
    <img src="/robokassa-logo.svg" alt="Robokassa" width="132" height="20" />
  </a>
);

export default RobokassaLogo;
