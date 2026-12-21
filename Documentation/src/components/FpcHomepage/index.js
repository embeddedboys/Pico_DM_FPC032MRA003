import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const content = {
  zh: {
    eyebrow: 'EMBEDDEDBOYS · DISPLAY MODULE',
    model: 'Pico DM',
    title: 'FPC032MRA003',
    intro: '一块为树莓派 Pico 设计的 3.2 英寸显示扩展板。通过 480 × 320 TFT 和电阻触摸屏，从屏幕驱动开始，动手构建自己的嵌入式界面。',
    primary: '开始上手',
    secondary: '下载演示固件',
    source: '查看项目源码',
    concept: '参考实物图片生成的 AI 动漫风简图 · 示意图，非实物照片',
    specs: [
      ['3.2 英寸', 'TFT 显示屏'],
      ['480 × 320', 'LCD 分辨率'],
      ['8080 并口', '8 位显示接口'],
      ['TSC2007', '电阻触摸控制器'],
    ],
    heading: '从一块屏幕开始',
    subheading: '先跑通示例，再构建自己的显示应用。',
    steps: [
      ['01', '认识显示模块', '核对显示与触控规格，查看安装方法和核心板要求。', '/get-started/example/'],
      ['02', '运行演示固件', '先点亮 LCD、检查触摸，再开始配置开发环境。', '/get-started/firmware/'],
      ['03', '准备开发环境', '安装 Pico SDK 和工具链，编译并运行示例工程。', '/env-setup/'],
      ['04', '移植自己的 GUI', '沿着 LCD 驱动和平台移植指南接入自己的界面。', '/porting/note/'],
    ],
    noteTitle: '先确认核心板配置',
    noteText: '默认显示模块不含树莓派 Pico 核心板。使用前请检查你已有的核心板是否引脚兼容。',
    noteLink: '查看核心板说明',
    noteHref: '/get-started/core-board/',
    license: '许可证',
    licenseHref: '/license/',
    thanks: '致谢',
    thanksHref: '/thanks/',
  },
  en: {
    eyebrow: 'EMBEDDEDBOYS · DISPLAY MODULE',
    model: 'Pico DM',
    title: 'FPC032MRA003',
    intro: 'A 3.2-inch display add-on for Raspberry Pi Pico. Start with a 480 × 320 TFT and resistive touch, then build an embedded interface of your own.',
    primary: 'Get started',
    secondary: 'Download demo firmware',
    source: 'View source code',
    concept: 'AI anime-style drawing based on the product photo · illustration, not a photo',
    specs: [
      ['3.2 inch', 'TFT display'],
      ['480 × 320', 'LCD resolution'],
      ['8080 parallel', '8-bit display bus'],
      ['TSC2007', 'Resistive touch'],
    ],
    heading: 'Start with the display',
    subheading: 'Bring up the example, then build your own display app.',
    steps: [
      ['01', 'Meet the display module', 'Check the display and touch specs, installation, and core board requirements.', '/get-started/example/'],
      ['02', 'Run the demo firmware', 'Light up the LCD and check touch before setting up the toolchain.', '/get-started/firmware/'],
      ['03', 'Set up your environment', 'Install Pico SDK and the toolchain, then build and run an example.', '/env-setup/'],
      ['04', 'Port your own GUI', 'Follow the LCD driver and platform guides to connect your interface.', '/porting/note/']
    ],
    noteTitle: 'Check the core board first',
    noteText: 'The display module does not include a Raspberry Pi Pico by default. Check that your core board is pin-compatible before setup.',
    noteLink: 'Core board details',
    noteHref: '/get-started/core-board/',
    license: 'License',
    licenseHref: '/license/',
    thanks: 'Acknowledgements',
    thanksHref: '/thanks/',
  },
};

export default function FpcHomepage({locale = 'zh'} = {}) {
  const page = content[locale] ?? content.zh;
  const asset = useBaseUrl('/img/fpc032-display-concept.svg');
  const pageBase = useBaseUrl('/');
  const pageLink = (path) => `${pageBase}${path.slice(1)}`;
  const getStarted = pageLink('/get-started/example/');
  const firmware = pageLink('/get-started/firmware/#_1');
  const source = 'https://github.com/embeddedboys/Pico_DM_FPC032MRA003';
  const note = pageLink(page.noteHref);

  return (
    <div className={`${styles.home} fpcHomePage`}>
      <section className={styles.hero} aria-labelledby="fpc-home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span />{page.eyebrow}</p>
          <p className={styles.productName}>{page.model}</p>
          <h1 id="fpc-home-title">{page.title}</h1>
          <p className={styles.intro}>{page.intro}</p>
          <div className={styles.actions}>
            <Link className={styles.primary} to={getStarted}>{page.primary}<span aria-hidden="true"> ↗</span></Link>
            <Link className={styles.secondary} to={firmware}>{page.secondary}</Link>
          </div>
          <Link className={styles.source} href={source} target="_blank" rel="noreferrer">
            {page.source}<span aria-hidden="true"> ↗</span>
          </Link>
        </div>

        <figure className={styles.artwork}>
          <div className={styles.artFrame}>
            <img src={asset} alt={locale === 'en' ? 'Anime-style drawing based on the FPC032MRA003 hardware photo, with its black frame, four corner screws, labeled GPIO header and demo screen; this is not a photograph' : '参考 FPC032MRA003 实物图片绘制的动漫风简图，画有黑色边框、四角螺丝、GP 引脚与演示屏幕；非实物照片'} width="1200" height="860" fetchPriority="high" />
            <span className={styles.cornerTag}><i /> 480 × 320 · TFT</span>
          </div>
          <figcaption>{page.concept}</figcaption>
        </figure>

        <dl id="_2" className={styles.specs}>
          {page.specs.map(([value, label]) => (
            <div className={styles.spec} key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.getStarted} aria-labelledby="fpc-start-title">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>{locale === 'en' ? 'YOUR NEXT STEPS' : 'QUICK START'}</p><h2 id="fpc-start-title">{page.heading}</h2></div>
          <p>{page.subheading}</p>
        </div>
        <div className={styles.steps}>
          {page.steps.map(([number, title, description, href]) => (
            <Link className={styles.step} to={pageLink(href)} key={number}>
              <span className={styles.stepNumber}>{number}</span>
              <span className={styles.stepCopy}><strong>{title}</strong><span>{description}</span></span>
              <span className={styles.stepArrow} aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <aside className={styles.notice}>
        <span className={styles.noticeMark} aria-hidden="true">i</span>
        <div><strong>{page.noteTitle}</strong><p>{page.noteText}</p></div>
        <Link to={note}>{page.noteLink}<span aria-hidden="true"> ↗</span></Link>
      </aside>

      <footer className={styles.footer}>
        <Link id="_3" to={pageLink(page.licenseHref)}>{page.license}</Link>
        <span aria-hidden="true">·</span>
        <Link id="_4" to={pageLink(page.thanksHref)}>{page.thanks}</Link>
      </footer>
    </div>
  );
}
