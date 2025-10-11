"use client";
import Image from "next/image";
import "./globals.css";

export default function Home() {
  return (
    <main>
      {/* ✅ 顶部导航栏 */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">凤歌 · FENGER</div>
          <ul className="nav-menu">
            <li><a href="#about">关于我</a></li>
            <li><a href="#skills">我的技能</a></li>
            <li><a href="#achievements">我的成就</a></li>
            <li><a href="#works">AI作品</a></li>
            <li><a href="#contact">联系我</a></li>
          </ul>
        </div>
      </nav>

      {/* ✅ Hero 区（全屏） */}
      <header className="hero full-screen">
        <div className="hero-content">
          <Image
            src="/images/avatar.png"
            alt="凤歌头像"
            width={150}
            height={150}
            className="avatar-large"
          />
          <h1>你好，我是凤歌</h1>
          <p className="subtitle">企业财务总监 · AI创作者 · 两个女儿的妈妈</p>
          <a href="#about" className="btn">了解更多</a>
        </div>
      </header>

      {/* ✅ 关于我（卡片化） */}
      <section id="about" className="section alt">
        <h2>关于我</h2>
        <div className="card-grid">
          <div className="card"><p>国家高新企业初创合伙人</p></div>
          <div className="card"><p>18年高新企业财务总监</p></div>
          <div className="card"><p>终身学习的践行者</p></div>
          <div className="card"><p>两个女儿的妈妈</p></div>
          <div className="card"><p>10年校级家委</p></div>
        </div>
      </section>

      {/* ✅ 我的技能（卡片化） */}
      <section id="skills" className="section">
        <h2>我的技能</h2>
        <div className="card-grid">
          <div className="card"><p>精通企业财税规划及风控管理</p></div>
          <div className="card"><p>熟悉中小制造业业务全流程</p></div>
          <div className="card"><p>鼎捷易飞 ERP 系统维护</p></div>
          <div className="card"><p>善于整合多方资源与需求</p></div>
          <div className="card"><p>AI初级技能：AI数据分析、AI写作、AI视频、AI智能体、AI编程</p></div>
        </div>
      </section>

      {/* ✅ 我的成就（卡片化） */}
      <section id="achievements" className="section alt">
        <h2>我的成就</h2>
        <div className="card-grid">
          <div className="card"><p>来深圳3年内完成结婚、买房、生子三件人生大事</p></div>
          <div className="card"><p>拥有两个优秀又活泼的女儿</p></div>
          <div className="card"><p>企业经营巅峰期年营收超1亿元</p></div>
          <div className="card"><p>多次“优秀家委”荣誉</p></div>
          <div className="card"><p>AI写作加强营15天变现4位数</p></div>
        </div>
      </section>

      {/* ✅ AI作品（统一卡片风格） */}
      <section id="works" className="section">
        <h2>AI作品</h2>
        <div className="card-grid">
          <div className="card">
            <h3>AI视频</h3>
            <p>沪教版英语同步课堂动画36集</p>
          </div>
          <div className="card">
            <h3>AI智能体</h3>
            <p>coze治愈系老奶奶工作流，n8n批量AI艺术工厂</p>
          </div>
          <div className="card">
            <h3>AI编程</h3>
            <p>黄金挖矿H5游戏，代办事项应用，英语单词记忆助手</p>
          </div>
        </div>
      </section>

      {/* ✅ 联系我（横向排版） */}
      <section id="contact" className="section contact">
        <h2>联系我</h2>
        <div className="contact-row">
          <Image
            src="/images/avatar.png"
            alt="头像"
            width={80}
            height={80}
            className="contact-avatar"
          />
          <div className="contact-info">
            <p>📱 18566269627</p>
            <p>📧 83812462@qq.com</p>
          </div>
          <Image
            src="/images/wechat-qrcode.png"
            alt="微信二维码"
            width={100}
            height={100}
            className="contact-qr"
          />
        </div>
      </section>

      {/* ✅ 页脚 */}
      <footer>
        <p>© 2025 凤歌 | Made with ❤️ by AI</p>
      </footer>
    </main>
  );
}
