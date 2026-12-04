import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

export default function Home() {
  const navigation = (
    <nav aria-label="メインナビゲーション">
      <ul className="md:flex">
        <li>
          <a className="block p-2" href="#about">
            プロフィール
          </a>
        </li>
        <li>
          <a className="block p-2" href="#work">
            実績・活動
          </a>
        </li>
        <li>
          <a className="block p-2" href="#learn">
            学んだこと
          </a>
        </li>
        <li>
          <a className="block p-2" href="#skills">
            スキル
          </a>
        </li>
      </ul>
    </nav>
  );

  return (
    <div className="">
      <header className="relative px-4 py-2 md:flex md:items-center md:justify-between bg-gray-800">
        <h1 className="text-2xl text-gray-200">kimiyasu</h1>

        <details className="md:hidden text-gray-200">
          <summary className="absolute top-2 right-4 cursor-pointer list-none rounded px-2 py-1 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true">☰</span> メニュー
          </summary>
          <div className="mt-2">{navigation}</div>
        </details>

        <div className="hidden md:block text-gray-200">{navigation}</div>
      </header>

      <div
        id="main-visual-img.png"
        className="relative isolate mx-auto flex aspect-[390/650] w-full items-center overflow-hidden text-white md:aspect-[1024/500] md:px-12 xl:aspect-[1920/700]"
      >
        <Image
          src="/main-sm.png"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 block object-cover md:hidden"
        />

        <Image
          src="/main-visual-lg.png"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 hidden object-cover md:block xl:hidden"
        />

        <Image
          src="/main-visual-xl.png"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 hidden object-cover xl:block"
        />

        <div className="absolute sm:top-[25%] left-1/2 -translate-x-1/2 w-100 md:w-150 p-3">
          <p className="text-sm font-semibold tracking-wider text-[#786353] text-xl">
            STUDENT PORTFOLIO / 2026
          </p>
          <h2 className="mt-4  text-[#786353] text-4xl font-bold">
            I want to use IT to alleviate the loneliness of people with
            disabilities or illnesses
          </h2>
          <a
            href="https://github.com/NK-kimiya?tab=repositories"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-800 px-20 py-3 font-semibold hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <FontAwesomeIcon
              icon={faGithub}
              className="w-5"
              aria-hidden="true"
            />
            GitHub
          </a>
        </div>
      </div>
      <main className="">
        <div id="about" className="w-5/6 mx-auto font-bold my-15">
          <small className="p-4">PROFILE</small>
          <h3 className="text-2xl font-bold">プロフィール</h3>
          <p>
            1歳3カ月のとき、高リスク群の神経芽腫と診断されました。抗がん剤治療によって完治したものの、治療の副作用は身体の成長に大きな影響を及ぼし、その後の人生にもさまざまな制約をもたらしました。
            中学生になると、後遺症によって大好きだったスポーツができなくなったことに加え、身体的な制約や将来に対するさまざまな葛藤を抱えるようになりました。さらに、日常生活の中で心ない言葉を掛けられることも多く、自分自身の価値を見失い、深い孤独を感じるようになりました。
            高校への進学を機に環境が変わることを期待しましたが、思い描いていたようにはいきませんでした。
            そんな私の転機となったのが、プログラミングとの出会いです。
            高校時代にWebコンテストへ参加したことをきっかけに、スポーツに代わる新たな趣味を見つけ、自分のアイデアを形にできるITの楽しさを知りました。
            さらに、大学でのハッカソンを通じて、ITには人々が抱える悩みや社会課題にアプローチできる可能性があることを実感しました。そして、自分自身が抱えてきたやるせない気持ちや孤独の経験も、プロダクトという形に変えることで、誰かの力になれるのではないかと考えるようになりITを通じて実現することが目標です。
          </p>
          <div className="my-10">
            <div className="flex shadow-sm my-3">
              <div className="p-2">
                <p>2021年</p>
                <small>高校</small>
              </div>
              <div className="p-2">
                <h3>Pollution Prevention Process</h3>
                <small>プログラミングとの出会い</small>
                <p>
                  環境問題に関するWeb教材の制作。全国中学高校Webコンテスト銀賞。
                </p>
                <a
                  href="https://portfolio-ppp.vercel.app/"
                  className="text-sm underline"
                  target="blank"
                >
                  制作実績を見る
                </a>
              </div>
            </div>
            <div className="flex shadow-sm my-3">
              <div className="p-2">
                <p>2023年</p>
                <small>大学</small>
              </div>
              <div className="p-2">
                <h3>ポチナビ</h3>
                <small>ITによる社会課題解決への関心</small>
                <p>
                  視覚障がい者向けの生活支援アプリの開発。最優秀賞・Happy
                  Hacking賞。
                </p>
                <a
                  href="https://hack-u-portfolio-site.vercel.app/"
                  className="text-sm underline"
                  target="blank"
                >
                  制作実績を見る
                </a>
              </div>
            </div>

            <div className="p-2 my-3 shadow-sm flex">
              <div className="p-2">
                <p>2026年</p>
                <small>大学</small>
              </div>
              <div>
                <h3>精神的苦痛に関する研究</h3>
                <small>データから精神的な課題を探る</small>
                <p>
                  統計解析・機械学習を活用した深刻な精神的苦痛の関連要因の探索。
                </p>
                <a
                  href="https://portfolio-site-thesis-project.vercel.app/"
                  className="text-sm underline"
                  target="blank"
                >
                  研究内容を見る
                </a>
              </div>
            </div>

            <div className="flex shadow-sm my-3">
              <div className="p-2">
                <p>2026年</p>
                <small>大学</small>
              </div>
              <div className="p-2 my-3">
                <h3>LifeNect</h3>
                <small>自身の経験をプロダクトへ</small>
                <p>
                  経験の共有と人とのつながり、RAGを活用したAIによって、不安や孤独感の軽減を目指すサービスの開発。
                </p>
                <a
                  href="https://portfolio-site-lifenect.vercel.app/"
                  className="text-sm underline"
                  target="blank"
                >
                  制作実績を見る
                </a>
              </div>
            </div>
          </div>
        </div>

        <section
          aria-labelledby="education-heading"
          className="mt-8 w-5/6 mx-auto"
        >
          <h4 id="education-heading" className="text-xl font-bold">
            学歴
          </h4>
          <ol className="mt-4 ml-2 space-y-6 border-l-2 border-green-800/30">
            <li className="relative pl-5">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[7px] size-3 rounded-full bg-green-800"
              />
              <h5 className="text-lg">高校</h5>
              <p>アレセイア湘南高校特進コース</p>
              <p className="mt-1 text-sm font-normal">令和3年4月入学</p>
            </li>
            <li className="relative pl-5">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[7px] size-3 rounded-full bg-green-800"
              />
              <p>鹿島学園高等学校(通信制)</p>
              <small>サポート校：トライ式高等学院普通科</small>
              <p className="mt-1 text-sm font-normal">
                令和3年9月転入学～令和5年3月卒業
              </p>
            </li>
            <li className="relative pl-5">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[7px] size-3 rounded-full bg-green-800"
              />
              <h5 className="text-lg">大学</h5>
              <p>サイバー大学IT総合学科</p>
              <p className="mt-1 text-sm font-normal">
                令和5年4月入学 ～ 令和9年3月卒業予定
              </p>
            </li>
          </ol>
        </section>

        <div id="work" className="w-5/6 mx-auto font-bold my-15">
          <small className="p-4">ACTIVE</small>
          <h3 className="text-2xl font-bold">実績・活動</h3>
          <div className="">
            <div className="shadow-sm p-6 m-2 lg:flex lg:justify-between my-6">
              <div className="w-2/4 lg:w-1/5 max-lg:mx-auto">
                <Image
                  className="w-80"
                  src="/2024-web-contest.png"
                  alt="第24回webコンテスト"
                  width={800}
                  height={600}
                  priority
                />
              </div>
              <div className="lg:w-4/5 max-lg:mx-auto p-2">
                <h3 className="text-lg pb-2">
                  第24回全国中学高校Webコンテスト(高校の部)
                </h3>
                <p className="text-sm">
                  ~5人の生徒がチームとなり、学習教材と問題解決の二つの分野から一つのWeb作品を作り、その制作過程と成果を競うコンテストです。
                  私たちのチームは、学習教材として環境問題のうち、海洋・水質・大気汚染を取り上げ、PPP(Pollution
                  Prevention Process)として参加し、銀賞を獲得しました。
                </p>
                <button className="bg-green-800 w-50 p-3 my-10 block mx-auto lg:mx-0">
                  <a
                    href="https://portfolio-ppp.vercel.app/"
                    className="block font-medium items-center text-white hover:underline text-blue-500"
                    target="blank"
                  >
                    詳しく見る
                  </a>
                </button>
              </div>
            </div>

            <div className="shadow-sm p-6 m-2 lg:flex lg:justify-between my-6">
              <div className="w-2/4 lg:w-1/5 mx-auto">
                <Image
                  className="w-80"
                  src="/hack-u.png"
                  alt="ハッカソンイメージ"
                  width={800}
                  height={600}
                  priority
                />
              </div>
              <div className="lg:w-4/5 max-lg:mx-auto p-2">
                <h3 className="text-lg pb-2">
                  Open Hack U 2023 ONLINEOpen Hack U 2023 ONLINE
                </h3>
                <p className="text-sm">
                  学生がチームを組みアイデアの企画から開発・発表までを限られた時間で行うハッカソンにチーム雛たちとして参加し、最優秀賞とHappy
                  Hacking賞を獲得しました。チームで開発したアプリは、目の見えない方々が日常生活をより安全かつ自立して過ごすための支援を目的とした、視覚障害者向けのナビゲーションアプリ「ポチナビ」を開発しました。
                </p>
                <button className="bg-green-800 w-50 p-3 my-10 block mx-auto lg:mx-0">
                  <a
                    href="https://hack-u-portfolio-site.vercel.app/"
                    className="block font-medium items-center text-white hover:underline text-blue-500"
                    target="blank"
                  >
                    詳しく見る
                  </a>
                </button>
              </div>
            </div>

            <div className="shadow-sm p-6 m-2 lg:flex lg:justify-between my-6">
              <div className="w-2/4 lg:w-1/5 mx-auto">
                <Image
                  className="w-80"
                  src="/academy-thesis.png"
                  alt="卒業研究のイメージ画像"
                  width={800}
                  height={600}
                  priority
                />
              </div>
              <div className="lg:w-4/5 max-lg:mx-auto p-2">
                <h3 className="text-lg pb-2">
                  卒業研究：精神的苦痛の関連要因の探索
                </h3>
                <p className="text-sm">
                  2024年の米国国民健康面接調査（NHIS）の成人データを用いて、K6指標に基づく深刻な精神的苦痛の有無と、心理的・社会的要因、身体的・生活上の要因、および人口統計学的要因との関連を探索的に分析
                </p>
                <button className="bg-green-800 w-50 p-3 my-10 block mx-auto lg:mx-0">
                  <a
                    href="https://portfolio-site-thesis-project.vercel.app/"
                    className="block font-medium items-center text-white hover:underline text-blue-500"
                    target="blank"
                  >
                    詳しく見る
                  </a>
                </button>
              </div>
            </div>

            <div className="shadow-sm p-6 m-2 lg:flex lg:justify-between my-6">
              <div className="w-2/4 lg:w-1/5 mx-auto">
                <Image
                  className="w-80"
                  src="/lifenect.png"
                  alt="lifenectイメージ"
                  width={800}
                  height={600}
                  priority
                />
              </div>
              <div className="lg:w-4/5 max-lg:mx-auto p-2">
                <h3 className="text-lg pb-2">個人開発：「LifeNect」</h3>
                <p className="text-sm">
                  孤独を感じている人や経験を発信したい人どうしが繋がれるコミュニティサービスです。ユーザー同士が交流するとデータが増えていき独自のAIを構築できます。
                  情報不足を解消することで、不安や孤独感を軽減することをコンセプトに開発しました。
                </p>

                <button className="bg-green-800 w-50 p-3 my-10 block mx-auto lg:mx-0">
                  <a
                    href="https://portfolio-site-lifenect.vercel.app/"
                    className="block font-medium items-center text-white hover:underline text-blue-500"
                    target="blank"
                  >
                    詳しく見る
                  </a>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div id="learn" className="w-5/6 mx-auto my-15">
          <small className="p-4 font-bold">LEARNING</small>
          <h3 className="text-2xl font-bold">学んだこと</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <div className="shadow-sm p-5 m-2">
              <h3 className="xl font-bold">AIプログラミング</h3>
              <p>
                AIを利用したアプリを外部APIを通して開発する方法や既存のAIモデルをアプリに組み込む、転移学習といったことを学びました。
              </p>
            </div>
            <div className="shadow-sm p-5 m-2">
              <h3 className="xl font-bold">アプリ開発</h3>
              <p>
                フロントエンドとバックエンドのフレームワークを使用しアプリを開発し、PaaSを利用したホスティングを学びました。
              </p>
            </div>
            <div className="shadow-sm p-5 m-2">
              <h3 className="xl font-bold">データサイエンス</h3>
              <p>
                記述統計や確率分布を使用した母集団の推定や検定、機械学習モデルによる予測と分析について学びました。
              </p>
            </div>
            <div className="shadow-sm p-5 m-2">
              <h3 className="xl font-bold">コンピューターサイエンス</h3>
              <p>
                コンピューターの仕組みやデータ構造とアルゴリズム、ネットワークとセキュリティ、Linuxについて学びました。
              </p>
            </div>
            <div className="shadow-sm p-5 m-2">
              <h3 className="xl font-bold">チーム開発</h3>
              <p>
                問題の定義から企画、機能の提案と開発までをチームを組んで開発
              </p>
            </div>
          </div>
          <div>
            <div className="w-full grid grid-cols-1 md:grid-cols-4 mx-auto my-10">
              <div className="shadow-sm py-3 m-2">
                <Image
                  className="w-30 block mx-auto"
                  src="/openbadge01.png"
                  alt="AI卒業研究のオープンバッジ"
                  width={800}
                  height={600}
                  priority
                />
                <Image
                  className="w-30 block mx-auto"
                  src="/badge-qr01.png"
                  alt="AI卒業研究のオープンバッジQRコード"
                  width={800}
                  height={600}
                  priority
                />
              </div>

              <div className="shadow-sm py-3 m-2">
                <Image
                  className="w-30 block mx-auto"
                  src="/openbadge-02.png"
                  alt="AI応用基礎レベルのオープンバッジ"
                  width={800}
                  height={600}
                  priority
                />
                <Image
                  className="w-30 block mx-auto"
                  src="/badgeqr-02.png"
                  alt="AI応用基礎レベルのオープンバッジQRコード"
                  width={800}
                  height={600}
                  priority
                />
              </div>

              <div className="shadow-sm py-3 m-2">
                <Image
                  className="w-30 block mx-auto"
                  src="/openbadge-03.png"
                  alt="AI/Artificial Intelligenceのオープンバッジ"
                  width={800}
                  height={600}
                  priority
                />
                <Image
                  className="w-30 block mx-auto"
                  src="/badgeqr-03.png"
                  alt="AI/Artificial IntelligenceのオープンバッジQRコード"
                  width={800}
                  height={600}
                  priority
                />
              </div>

              <div className="shadow-sm py-3 m-2">
                <Image
                  className="w-30 block mx-auto"
                  src="/openbadge-04.png"
                  alt="ソフトウェア/Software Engineeringのオープンバッジ"
                  width={800}
                  height={600}
                  priority
                />
                <Image
                  className="w-30 block mx-auto "
                  src="/badgeqr-04.png"
                  alt="ソフトウェア/Software EngineeringのオープンバッジQRコード"
                  width={800}
                  height={600}
                  priority
                />
              </div>

              <div className="shadow-sm py-3 m-2">
                <Image
                  className="w-30 block mx-auto"
                  src="/openbadge05.png"
                  alt="テクノロジー基礎Ⅰのオープンバッジ"
                  width={800}
                  height={600}
                  priority
                />
                <Image
                  className="w-30 block mx-auto"
                  src="/badgeqr-05.png"
                  alt="テクノロジー基礎ⅠのオープンバッジQRコード"
                  width={800}
                  height={600}
                  priority
                />
              </div>

              <div className="shadow-sm py-3 m-2">
                <Image
                  className="w-30 block mx-auto"
                  src="/openbadge07.png"
                  alt="テクノロジー基礎IIのオープンバッジ"
                  width={800}
                  height={600}
                  priority
                />
                <Image
                  className="w-30 block mx-auto"
                  src="/badgeqr-07.png"
                  alt="テクノロジー基礎IIのオープンバッジQRコード"
                  width={800}
                  height={600}
                  priority
                />
              </div>

              <div className="shadow-sm py-3 m-2">
                <Image
                  className="w-30 block mx-auto"
                  src="/openbadge06.png"
                  alt="数学基礎/のオープンバッジ"
                  width={800}
                  height={600}
                  priority
                />
                <Image
                  className="w-30 block mx-auto"
                  src="/badgeqr-06.png"
                  alt="テクノロジー基礎ⅠのオープンバッジQRコード"
                  width={800}
                  height={600}
                  priority
                />
              </div>

              <div className="shadow-sm py-3 m-2">
                <Image
                  className="w-30 block mx-auto"
                  src="/openbadge08.png"
                  alt="AIリテラシーレベルのオープンバッジ"
                  width={800}
                  height={600}
                  priority
                />
                <Image
                  className="w-30 block mx-auto"
                  src="/badgeqr-08.png"
                  alt="AIリテラシーレベルのオープンバッジQRコード"
                  width={800}
                  height={600}
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <div id="skills" className="w-5/6 mx-auto">
          <small className="p-4 font-bold">SKILL</small>
          <h3 className="text-2xl font-bold">スキル・使用ツール</h3>
          <div className="grid gric-cols-1 md:grid-cols-2 lg:grid-cols-4">
            <p className="text-center m-2 shadow-sm p-4">HTML/CSS</p>
            <p className="text-center m-2 shadow-sm p-4">
              JavaScript/TypeScript
            </p>
            <p className="text-center m-2 shadow-sm p-4">Next.js/React.js</p>
            <p className="text-center m-2 shadow-sm p-4">Python/R</p>
            <p className="text-center m-2 shadow-sm p-4">Django</p>
            <p className="text-center m-2 shadow-sm p-4">Tensorflow</p>
            <p className="text-center m-2 shadow-sm p-4">GitHub/Vscode/Codex</p>
            <p className="text-center m-2 shadow-sm p-4">Render.com/vercel/</p>
            <p className="text-center m-2 shadow-sm p-4">Resend/Namecheape/</p>
            <p className="text-center m-2 shadow-sm p-4">Pinecone</p>
            <p className="text-center m-2 shadow-sm p-4">supabase</p>
            <p className="text-center m-2 shadow-sm p-4">CloudFlare</p>
          </div>
        </div>
        <div className="text-center mt-15 mx-auto items-center">
          <h3>連絡先</h3>
          <a
            href="https://github.com/NK-kimiya?tab=repositories"
            className="mt-6 inline-flex items-center gap-2 bg-green-800 px-20 py-3 font-semibold hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white text-white"
          >
            <FontAwesomeIcon
              icon={faGithub}
              className="w-5"
              aria-hidden="true"
            />
            GitHub
          </a>
          <p className="p-4">Kinarishige26@gmail.com</p>
        </div>
      </main>
      <footer className="md:flex md:justify-between mt-10 bg-gray-800">
        <h1 className="text-2xl py-2 px-4 text-gray-400">kimiyasu</h1>
        <nav className="">
          <ul className="flex text-gray-500">
            <li className="p-2">
              <a href="#work">ABOUT</a>
            </li>
            <li className="p-2">
              <a href="#work">ACTIVE</a>
            </li>
            <li className="p-2">
              <a href="#learn">LEARNING</a>
            </li>
            <li className="p-2">
              <a href="#SKILLS">SKILLS</a>
            </li>
          </ul>
        </nav>
      </footer>
    </div>
  );
}
