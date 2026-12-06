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
            隐私政策与个人信息处理规则
          </h1>
          <p style={{ marginBottom: '2rem', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
            2026年12月6日版本。本文为俄文版本（<A href="https://res-expo.com/policy" />）的译文，如有歧义，以俄文版本为准。
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', lineHeight: '1.6', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
            <p>
              本隐私与个人信息处理政策（以下简称“本政策”）规定“BUSINESSFIRST”有限责任合伙（BIN：250740000431，法定地址：哈萨克斯坦共和国阿斯塔纳市叶西尔区瑟格纳克街47号楼157号非住宅用房，电子邮箱：<A href="mailto:office@res-expo.com">office@res-expo.com</A>，电话：+7 775 026 66 88，以下简称“运营方”）处理和使用个人信息及其他数据的程序。本政策的现行版本始终在以下网址公开发布：<A href="https://res-expo.com/zh/policy" />
            </p>
            <p>
              用户通过各项服务向运营方提供个人信息及其他数据，即表示同意按本政策规定的条件使用该等数据。
            </p>
            <p>
              如用户不同意本政策条款，应停止使用各项服务。
            </p>
            <p>
              用户开始使用各项服务，即视为无条件接受本政策。
            </p>

            <h3 style={h3Style}>1. 术语与定义</h3>
            <p>1.1. 服务——网站 <A href="https://res-expo.com/" />，以及通过 WhatsApp（号码 +7 775 026 66 88）和电子邮件与运营方的往来通信。<br/>
              网站及其各组成部分（包括软件和设计）的全部专有权利归运营方所有。向用户转让专有权利不属于本政策的调整范围。<br/>
              1.2. 用户——使用各项服务的人士。<br/>
              1.3. 法律法规——哈萨克斯坦共和国现行法律法规。<br/>
              1.4. 《个人信息法》——哈萨克斯坦共和国2013年5月21日第94-V号《关于个人信息及其保护法》。<br/>
              1.5. 个人信息——用户在注册、填写表格、与运营方通信或使用各项服务过程中自行提供的个人信息。<br/>
              1.6. 数据——关于用户的其他数据（不属于个人信息范畴）。<br/>
              1.7. 注册——用户在服务中填写注册表格，提供所需信息，并在必要时提交扫描文件。<br/>
              1.8. 注册表格——为完整使用各项服务，用户须在服务中填写的表格。<br/>
              1.9. 服务项目——运营方依据协议提供的服务，包括参加和参观 RES+ EXPO 展会的服务。
            </p>

            <h3 style={h3Style}>2. 个人信息的收集与处理</h3>
            <p>2.1. 运营方仅收集和存储提供服务及与用户沟通所必需的个人信息。<br/>
              2.2. 个人信息可用于以下目的：<br/>
              2.2.1 向用户提供服务；<br/>
              2.2.2 识别用户身份；<br/>
              2.2.3 与用户沟通；<br/>
              2.2.4 向用户发送广告资料、信息和询问；<br/>
              2.2.5 开展统计及其他研究；<br/>
              2.2.6 编制与参展相关的商业报价、合同、发票及其他文件；<br/>
              2.2.7 答复咨询（包括通过 WhatsApp），并发送关于预订、付款期限和展会筹备的通知。<br/>
              2.3. 运营方处理的数据包括但不限于：<br/>
              2.3.1 姓名（含父称）；<br/>
              2.3.2 电子邮箱地址；<br/>
              2.3.3 电话号码（含手机号码）；<br/>
              2.3.4 用户所代表机构的名称、BIN/注册号、地址、银行账户信息；签字人的姓名、职务及授权依据；<br/>
              2.3.5 编制参展合同、发票及相关文件所需的数据；<br/>
              2.3.6 通过 WhatsApp 通信时：电话号码、WhatsApp 用户名、消息内容以及发送的文件（文档、照片、语音消息）；<br/>
              2.3.7 技术数据：IP 地址、浏览器信息、服务运行所需的 Cookie。<br/>
              2.4. 用户不得在服务中填写第三方的个人信息（在持有该等人员同意的书面证明而代表其利益的情形除外）。<br/>
              2.5. 网站 res-expo.com 使用 Cookie，包括 LinkedIn Insight Tag 分析工具，用于衡量广告效果。用户可在浏览器设置中禁用或删除 Cookie；此时服务的部分功能可能无法正常使用。<br/>
              2.6. 参展商在 businessfirst.app 平台个人账户及展会门户中填写的数据（申请、企业信息、合同与发票、展位工作人员、布展人员、运输信息）依照该平台的隐私政策处理：<A href="https://businessfirst.app/privacy" />。
            </p>

            <h3 style={h3Style}>3. WHATSAPP 通信与自动助手</h3>
            <p>3.1. 用户通过 WhatsApp 联系运营方时，消息经由 WhatsApp Business 平台（Meta Platforms, Inc. 及其关联公司）传输，并保存在运营方的服务器上。<br/>
              3.2. 部分回复可能由自动助手（基于人工智能的程序）生成，用于解答有关展会的问题，协助选择展位、编制商业报价及文件。金额、价格和合同条款仅取自运营方系统。用户可随时要求转接人工经理。<br/>
              3.3. 为生成回复，通信内容可能仅为此目的传送给人工智能服务提供商，且该提供商无权将其用于任何其他目的。<br/>
              3.4. 如不希望继续接收运营方的 WhatsApp 消息，只需发送“STOP”（或“СТОП”）或告知经理。
            </p>

            <h3 style={h3Style}>4. 个人信息及其他数据的处理程序</h3>
            <p>4.1. 运营方承诺依照哈萨克斯坦共和国2013年5月21日第94-V号《关于个人信息及其保护法》及运营方内部文件使用个人信息。<br/>
              4.2. 用户的个人信息及其他数据予以保密，但属于公开信息的除外。<br/>
              4.3. 运营方的个人信息主数据库位于哈萨克斯坦共和国境内。在网站 res-expo.com 运行并通过其表格接收申请、通过 WhatsApp 通信以及使用自动助手时，数据可能在上述目的所需范围内被传输至哈萨克斯坦共和国境外（跨境传输）。跨境传输按照《个人信息法》规定的程序和条件进行。用户在网站提交表格或通过 WhatsApp 与运营方开始通信，即表示同意该等传输。<br/>
              4.4. 运营方有权在未经用户同意的情况下，向以下主体提供用户的个人信息和数据：<br/>
              4.4.1 国家机关（包括调查和侦查机关）及地方自治机关，依其合理请求提供；<br/>
              4.4.2 哈萨克斯坦共和国现行法律法规明确规定的其他情形。<br/>
              4.5. 如用户已表示同意，或为用户使用服务、向用户提供服务所必需，运营方有权向第4.4条未列明的第三方提供个人信息和数据。该等第三方包括：<br/>
              — Meta Platforms, Inc.（WhatsApp）——消息传递；<br/>
              — 运营方服务器的托管服务商（哈萨克斯坦共和国）——数据存储；<br/>
              — 人工智能服务提供商——生成自动助手的回复；<br/>
              — Vercel Inc.（美国）——托管网站 res-expo.com 并接收网站表格提交的申请；<br/>
              — Google（Google Workspace）——运营方电子邮箱及网站表格申请的存储；<br/>
              — Bitrix24（CRM 系统）——申请登记及参展商服务；<br/>
              — Telegram——向运营方员工通知新申请；<br/>
              — LinkedIn——数据分析及广告效果衡量（第2.5条）；<br/>
              — 银行及支付机构——办理付款。<br/>
              4.6. 运营方对个人信息和数据进行自动化处理。
            </p>

            <h3 style={h3Style}>5. 存储期限</h3>
            <p>5.1. 个人信息的存储期限以实现处理目的所需为限，但不超过用户参加的最后一届展会结束后3（三）年（如用户未参加展会——自其最后一次联系运营方之日起计算），哈萨克斯坦共和国法律法规要求更长期限的除外（例如会计凭证和合同）。<br/>
              5.2. 存储期限届满后，个人信息将被销毁或匿名化处理。
            </p>

            <h3 id="delete" style={h3Style}>6. 用户权利与数据删除</h3>
            <p>6.1. 用户有权查询其个人信息，要求更正、封存或删除，并有权撤回对处理的同意。<br/>
              6.2. 为此，请发送邮件至 <A href="mailto:office@res-expo.com">office@res-expo.com</A>，主题注明“个人信息”（Personal data），并写明联系运营方时使用的姓名、电话号码和/或电子邮箱地址。<br/>
              6.3. 运营方将在《个人信息法》规定的期限内答复请求。<br/>
              6.4. 删除后，WhatsApp 通信记录及其他数据将从运营方系统中删除，但运营方依法必须保存的信息（合同、发票、付款凭证）除外。已删除的数据可能在备份中保留，直至备份按计划被覆盖。<br/>
              6.5. businessfirst.app 平台个人账户数据的删除程序见该平台的隐私政策：<A href="https://businessfirst.app/privacy" />。
            </p>

            <h3 style={h3Style}>7. 个人信息安全保障</h3>
            <p>7.1. 运营方依照法律法规对个人信息及其他数据进行妥善保护，并采取必要且充分的组织和技术措施保护个人信息。<br/>
              7.2. 所采取的保护措施可防止个人信息遭受非法或意外访问、销毁、篡改、封存、复制、传播，以及第三方的其他非法行为。
            </p>

            <h3 style={h3Style}>8. 其他条款</h3>
            <p>8.1. 本政策以及用户与运营方之间因适用本政策而产生的关系，适用哈萨克斯坦共和国法律。<br/>
              8.2. 因本政策产生的一切争议，依照运营方注册地的现行法律解决。用户在提起诉讼前，须履行强制性诉前程序，向运营方提交书面索赔。索赔答复期限为30（三十）个工作日。<br/>
              8.3. 如本政策的一项或多项条款因任何原因被认定无效或不具法律效力，不影响其余条款的效力和适用。<br/>
              8.4. 运营方有权随时单方面修改本政策（全部或部分），无需事先征得用户同意。所有修改自本政策在其开头所示网址发布之时起生效。<br/>
              8.5. 用户应自行关注本政策的变更并查阅现行版本。<br/>
              8.6. 有关本政策的任何建议或问题，请发送至电子邮箱 <A href="mailto:office@res-expo.com">office@res-expo.com</A> 或致电 +7 775 026 66 88（含 WhatsApp）。
            </p>
          </div>
        </div>
      </main>
      <Footer onOpenModal={onOpenModal} />
    </div>
  );
};

export default PolicyPage;
