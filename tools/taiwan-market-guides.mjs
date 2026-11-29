const metaCreators = 'https://en-gb.facebook.com/business/instagram/collaborate-with-creators';
const metaPermissions = 'https://en-gb.facebook.com/business/webinars/amplifying-authenticity';
const taiwanDisclosure = 'https://law.ftc.gov.tw/law/LawContent.aspx?id=FL037059';
const taiwanWithholding = 'https://www.ntbt.gov.tw/English/multiplehtml/5c31910bdf4448b8a5193457d84e2cb3';
const japanSourceIncome = 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2878.htm';
const japanWithholding = 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2884.htm';
const japanTaiwanTax = 'https://www.nta.go.jp/publication/pamph/gensen/aramashi.pdf';

export const taiwanMarketGuides = [
  {
    zhSlug: 'taiwan-kol-quote-budget-breakdown',
    slug: 'taiwan-kol-quote-budget-breakdown',
    en: {
      title: 'Taiwan KOL Quote & Budget Breakdown',
      description: 'Build a Taiwan creator budget and compare quotes for production, posting, usage rights, agency work, and media spend before approving a purchase order.',
      service: ['/en/services/taiwan-influencer-marketing/', 'Taiwan influencer marketing services'],
      contact: 'Send your Taiwan launch date, creator deliverables, intended usage, and total budget in your approval currency.',
      sections: [
        ['rfq', 'Give each vendor the same request for quote', `
<p>Start with one buying decision. Will your first Taiwan campaign introduce a product, produce local creative for paid testing, or drive traffic to a ready-to-buy page? Set a Traditional Chinese brief with the product variant available in Taiwan, where it ships, what a creator can demonstrate, and who approves the local claims. Ask every vendor to price the same creator count, deliverables, posting window, and revision rounds.</p>
<p>Request two scopes on the same sheet. The base scope can cover creator production and organic publication. The optional scope can add paid rights for a selected asset, local cutdowns, or media management. Define the trigger and lead time for each option so the regional team can approve it after reviewing the organic post.</p>`],
        ['comparison', 'Compare the landed cost in one approval currency', `
<ul>
<li><strong>Creator work and placement.</strong> Quote script, filming, editing, Traditional Chinese captions, posting account, live-post retention, and revision or reshoot terms. List raw footage and clean masters as separate deliverables if needed.</li>
<li><strong>Licence.</strong> Price organic brand reposting, paid placements, creator identity, and localization separately. Specify markets, channels, versions, dates, exclusivity, and renewal.</li>
<li><strong>Operations.</strong> Break out outreach, sample logistics, bilingual approvals, media account setup, optimization, and reporting. Ask which fees change if the scope slips or a creator is replaced.</li>
<li><strong>Media and payment.</strong> Show the spending cap and billing account, who pays the platform, and how advances are reconciled. Put taxes, withholding treatment, courier charges, FX and bank fees in their own columns.</li>
</ul>
<p>Convert both quotes at the same finance-approved exchange rate and record the rate date. Add required items, applicable buyer-side charges and the approved spend cap for each scope. If a vendor already includes a charge, mark it as included once. Keep unapproved options outside the committed total and give the purchase order a change-approval ceiling.</p>`],
        ['approval', 'Decide what unlocks the second tranche', `
<p>Before launch, agree what an acceptable post looks like and how Taiwan traffic will be measured. Assign a dated review window, one local landing page and tagged links where available. Check stock, delivery terms, and mobile checkout in Taiwan before approving spend. For paid testing, require signed rights and a successful draft preview in the actual ad account.</p>
<p>At close-out, match the invoice to accepted deliverables and platform billing. Retain posted URLs, approved files, rights expiry and spend per ad. If analytics are incomplete, record the available evidence and agree what to fix before the next purchase. The <a href="/en/insights/meta-partnership-ads-creator-licensing/">Meta licensing guide</a> has the account and rights checks to attach to the quote.</p>`]
      ],
      faq: [
        ['Should we request a quote in TWD or our home currency?', 'Ask for the underlying TWD line items and the billing currency. Use a consistent exchange-rate date for internal comparison, then agree who bears currency and transfer differences before signing.'],
        ['Can we buy organic production now and add paid rights later?', 'Yes, if the creator agrees. Put eligible assets, option validity, territory, duration, approval lead time, and the additional licence fee in the quote. Obtain the signed release and platform permission before spending.'],
        ['What do we reconcile when media is prepaid?', 'Request platform billing and spend by account and ad ID, plus the agency fee calculation and the refund or credit treatment for unspent funds. Reconcile those records against the approved media cap.']
      ]
    },
    ja: {
      title: '台湾KOL・インフルエンサー見積りと予算配分ガイド',
      description: '日本企業が台湾KOLへ発注する際の見積りを比較。制作・投稿、二次利用、運用、広告費を分け、円換算や越境配送、追加発注の条件まで確認します。',
      service: ['/en/services/taiwan-influencer-marketing/', '台湾のインフルエンサー支援サービス（英語）'],
      contact: '台湾での発売日、希望する投稿形式、二次利用先、社内決裁の予算枠をお知らせください。',
      sections: [
        ['rfq', '台湾向けの見積依頼書を一枚にそろえる', `
<p>日本本社で稟議を出す前に、台湾側の販売先と商品仕様を確定します。依頼書には繁体字の商品名、台湾の販売ページ、試用に必要な日数、投稿候補日、避けたい表現、社内承認者を記載。各社に同じ人数、媒体、投稿本数、修正回数で見積りを依頼します。字幕の作成と日本語の確認用訳も範囲に入れておくと、審査工数を比較できます。</p>
<p>初回は投稿までを基本発注とし、広告転用や採用素材の追加編集を別の発注枠にできます。追加枠の有効期限、申込みから権限付与までの日数、繁体字版と日本語版の扱いを先に合意しておけば、台湾での公開後に素材を選べます。</p>`],
        ['budget', '稟議用の円換算と現地支払額を照合する', `
<ul>
<li><strong>制作・投稿費。</strong> 構成、撮影、字幕、クリエイター本人の投稿、掲載維持、納品ファイルと修正回数を記載します。</li>
<li><strong>二次利用料。</strong> 台湾のブランドSNS、EC商品ページ、広告、クリエイター名義の配信を分け、対象素材、期間、地域、編集可否を確認します。</li>
<li><strong>進行・運用費。</strong> 候補選定、日中の連絡、サンプル配送、レビュー取りまとめ、配信設定、報告を分け、固定費と従量費の算定根拠を確認します。</li>
<li><strong>広告費・支払付帯費。</strong> 媒体の上限、立替か直接払いか、証憑と残額精算を明記。見積書に税の扱い、振込手数料、国際配送の負担者を加えます。</li>
</ul>
<p>比較表には原通貨の小計と共通レートで換算した円額を併記します。社内決裁用レートの基準日と、実際の支払時の差額負担を分けて管理してください。媒体費を変更する場合は運用料の最低額、課金基準、立替手数料も再計算します。</p>`],
        ['approval', '追加発注は公開確認と広告プレビューの後に', `
<p>台湾側の担当者が投稿URL、繁体字字幕、商品ページの在庫と配送条件を確認し、日本本社へ提出します。広告に進む候補は、素材ごとの利用許諾、台湾向けの配信期限、実際の広告アカウントでのプレビューを確認してから予算を開放します。媒体費は請求と同じアカウントの消化明細で照合します。</p>
<p>発注書にない翻訳追加、撮り直し、掲載延長、配信地域の拡大には事前承認者を置きます。発注前に<a href="/ja/insights/taiwan-creator-contract-tax-workflow/">台湾クリエイター契約・納品の実務フロー</a>も参照し、支払条件と検収基準を合わせてください。</p>`]
      ],
      faq: [
        ['見積りは台湾ドルと円のどちらでもらうべきですか？', '内訳を台湾ドルで把握し、実際の請求通貨も確認します。稟議は全社共通の基準日とレートで比較し、送金時の差額負担は契約で決めておきます。'],
        ['「広告運用込み」の見積りで何を確認しますか？', '運用人件費、二次利用料、媒体消化額のどれを含むか確認します。広告アカウントの名義、媒体の上限、未消化分の精算と証憑も揃えます。'],
        ['予算を抑えて二次利用の枠だけ確保できますか？', '対象素材と利用先、追加料金、申込期限、権限が付与されるまでの期間をオプションとして合意します。公開を確認して素材を選び、書面と広告権限が揃ってから配信します。']
      ]
    }
  },
  {
    zhSlug: 'meta-partnership-ad-code-permissions',
    slug: 'meta-partnership-ads-creator-licensing',
    en: {
      title: 'Meta Partnership Ads & Creator Licensing in Taiwan',
      description: 'Plan Taiwan Meta Partnership Ads with a creator licence, the right ad account, approved local edits, and a documented end date for paid use.',
      service: ['/en/services/instagram-influencer-marketing/', 'Instagram influencer marketing services'],
      contact: 'Share the creator formats, Taiwan placements, ad account owner, term and intended local edits.',
      sections: [
        ['rights', 'Define the licence that travels with the asset', `
<p>List the creator post, approved file version, Instagram or Facebook placement, Taiwan territory, start and end in Taipei time, and the brand or agency authorized to operate it. Agree whether the campaign includes only the original post or also a subtitled cut, brand-account upload, product-page embed, or use outside Taiwan. List music, voice, likeness, and other third-party rights for each version.</p>
<p>Give the media buyer a one-page rights schedule and store the approval email or signed appendix with it. Put the final caption and any Traditional Chinese claims through local review. For sponsorship disclosure, check Meta's branded-content guidance and Taiwan's Fair Trade Commission guidance on endorser relationships.<br><a href="${metaCreators}">Meta guidance on creator collaboration and branded content</a><br><a href="${taiwanDisclosure}">Taiwan Fair Trade Commission endorsement guidance (Chinese)</a></p>`],
        ['access', 'Give the actual advertiser permission and proof the draft', `
<p>Meta describes content-level and account-level Partnership Ads permissions. A specific post can be approved at content level, including through a creator-shared ad code. Meta says each code is usable by one advertiser. For repeated collaboration, review whether account-level access fits the agreed scope and verify who can use it before granting access.<br><a href="${metaPermissions}">Meta training on content- and account-level permissions</a><br><a href="${metaCreators}">Meta guidance on ad codes and eligibility</a></p>
<ol>
<li>Confirm the brand, agency operator, Meta business and ad account ID before asking the creator to grant access.</li>
<li>Build the draft in that account and check both identities, caption, placements, final URL, and Taipei schedule. Ask the local reviewer to check mobile cropping, claims and disclosure before launch.</li>
<li>Record the final version and ad IDs alongside the licence. If agency ownership changes, get written approval and verify permission in the receiving account before moving spend.</li>
</ol>`],
        ['expiry', 'Close paid use in each account', `
<p>Give the media buyer a shutdown deadline earlier than the contractual expiry and assign a backup operator. Check active and scheduled ads, copied ad sets, and edited versions uploaded separately. Capture account and ad IDs, status and timestamps, then check post-expiry delivery with the reporting time zone in view.</p>
<p>If the creator later withdraws account access, confirm that the operator has completed the scheduled shutdown and archived the proof. Renew in writing before restarting any paused ads. For procurement, put each usage option and renewal in the <a href="/en/insights/taiwan-kol-quote-budget-breakdown/">Taiwan quote breakdown</a> so finance can approve it separately.</p>`]
      ],
      faq: [
        ['Can our agency and our Taiwan team use one creator ad code independently?', 'Meta says one advertiser can use a code. Decide which advertiser and ad account will run the campaign, then verify access in its draft. If you need a second setup, agree the required permissions and rights with the creator.'],
        ['Can we add English subtitles after approving the Taiwan ad?', 'Check whether editing and the new language version are in the licence. Approve the exact cut and test eligibility in Ads Manager before it runs. Confirm additional territory if you also change targeting.'],
        ['What should the media buyer hand back at expiry?', 'Ask for the ad account and ad IDs, delivery status and timestamps, and a follow-up check for spend beyond the agreed cutoff. Include copies and separately uploaded cuts in the record.']
      ]
    },
    ja: {
      title: '台湾市場向けMetaパートナーシップ広告・二次利用許諾ガイド',
      description: '台湾のクリエイター素材をMeta広告で使うために、広告コード、利用許諾、繁体字の編集、代理店への権限付与、配信停止の手順を確認します。',
      service: ['/en/services/instagram-influencer-marketing/', 'Instagramのクリエイター支援サービス（英語）'],
      contact: '配信予定のアカウント、台湾での掲載面、対象素材、字幕・改変の内容と希望期間をお知らせください。',
      sections: [
        ['rights', '日本本社・台湾担当・代理店の利用範囲を決める', `
<p>発注書には素材ごとに元の投稿URLと承認済みの版を記載します。台湾向けの広告配信、自社SNSへの転載、日本の営業資料への掲載、ECでの使用、長尺版からの切り出しは、それぞれ用途を列挙します。地域、期間、配信名義、編集可能な箇所、競合制限と延長条件を書面化し、音源や出演者など第三者の権利も確認します。</p>
<p>台湾担当が繁体字の商品名や効能表現、クリエイターと広告主の関係の表示を確認し、日本本社が字幕やトリミング後の最終版を承認します。投稿に関するMetaのガイダンスと台湾の薦証広告の考え方もチェックしてください。<br><a href="${metaCreators}">Meta公式のクリエイターコラボレーションガイド（英語）</a><br><a href="${taiwanDisclosure}">台湾公平交易委員会の薦証広告ガイド（繁体字）</a></p>`],
        ['access', '広告コードは実際の広告主とアカウントを確定してから', `
<p>Metaは、個別の投稿に対するコンテンツ単位と、継続連携で用いられるアカウント単位の権限を案内しています。Metaの説明では、クリエイターが共有する広告コードは一つの広告主が使用できます。本社と現地代理店のどちらが配信するか決め、広告アカウントIDと操作者を台帳に記録してから権限を依頼します。<br><a href="${metaPermissions}">Meta公式の権限管理解説（英語）</a><br><a href="${metaCreators}">Meta公式の広告コードと利用条件（英語）</a></p>
<p>現地の配信担当者がAds Managerで下書きを作り、表示される双方のアカウント、対象投稿、繁体字のリンク先、モバイルの裁ち落としを確認します。日本本社が承認した素材の版とプレビューが一致したら、承認者、配信期間と広告IDを記録。代理店を切り替える場合は、新しい担当が使用できる権利と設定を確認してから再開します。</p>`],
        ['expiry', '台湾時間の終了日と停止証跡を共有する', `
<p>権利台帳に台湾時間で利用期間を記載し、日本の担当者にも日本時間で終了時刻を通知します。広告セットの複製、予約中の広告、ブランドが別にアップロードした短尺版も対象に含め、権限のある配信担当者が期限までに停止します。広告ID、停止時刻、ステータスを保存し、次の集計で期限後の配信実績を確認します。</p>
<p>広告停止後にアクセスの解除やアーカイブを関係者と確認します。配信地域や期間を広げるときは許諾書と見積りの両方を更新してください。<a href="/ja/insights/taiwan-kol-quote-budget-breakdown/">台湾KOLの見積り・予算配分ガイド</a>に利用料と配信費の分け方があります。</p>`]
      ],
      faq: [
        ['日本本社と台湾代理店が同じ広告コードを使えますか？', 'Metaの説明では一つのコードを利用できる広告主は一者です。配信主体を契約で決め、実際の広告アカウントの下書きで確認します。別の配信主体が必要なら許諾と設定を再確認します。'],
        ['繁体字字幕や日本語字幕を後から付けられますか？', '字幕、改変、使用地域を許諾書で確認し、クリエイターと最終版を承認します。編集後の素材で広告配信が可能かも下書きで検証してください。'],
        ['二次利用の期限には誰が何をしますか？', '権限のある配信担当が複製や予約分まで停止し、広告ID、時刻と状態をブランドに提出します。次の集計で期限後の消化を確認し、必要なアカウント権限の解除を行います。']
      ]
    }
  },
  {
    slug: 'taiwan-creator-contract-tax-workflow',
    en: {
      title: 'Cross-Border Taiwan Creator Contracts, Tax & Deliverables Workflow',
      metaTitle: 'Taiwan Creator Contracts, Withholding & Deliverables',
      description: 'Contract and pay Taiwan creators from abroad. Confirm the payer, withholding review, usage rights, acceptance criteria, and evidence for settlement.',
      service: ['/en/services/taiwan-influencer-marketing/', 'Taiwan creator campaign services'],
      contact: 'Send the paying entity, creator or agency route, destination market, deliverables, and target release date.',
      sections: [
        ['parties', 'Map the contracting, paying and rights-holding parties', `
<p>Draw the chain before sending a purchase order. You can hire a Taiwan creator directly, contract with their management company, or buy a managed campaign through a local agency. Record each legal entity, signatory, payee, bank beneficiary, financial document issuer, and the party able to grant the rights. Ask an intermediary for written confirmation of its authority to commit the creator and license the content.</p>
<p>Use a bilingual scope and specify the controlling language, reviewer, review deadline in Taipei time, and change approval process. Separate production, publication, licensing, and reimbursable costs. Set the currency, the party covering bank fees, gross fee versus agreed net receipt, and what evidence triggers each payment.</p>`],
        ['withholding', 'Give finance the facts before fixing the net payment', `
<p>Provide the payer and payee jurisdictions, tax residence, individual or entity status, place of performance, planned rights use and itemized contract. Ask finance in the relevant jurisdictions to confirm income characterization, source, who must withhold, reporting, indirect tax, and what documentation is needed before payment. Taiwan's tax authority distinguishes categories and recipient status in its withholding guidance. Where a Japan entity pays, have its tax team check the Japan-source rules and any applicable relief procedure. Write the approved treatment into the purchase order.<br><a href="${taiwanWithholding}">Taipei tax authority withholding guidance</a><br><a href="${japanSourceIncome}">Japan National Tax Agency guidance on Japan-source income (Japanese)</a><br><a href="${japanWithholding}">Japan National Tax Agency withholding guidance (Japanese)</a></p>`],
        ['acceptance', 'Use an acceptance record that finance can match', `
<ol>
<li><strong>Before production.</strong> Confirm who handles customs and samples, expected arrival, product availability in Taiwan, approved claims and sponsorship disclosure. Check the local endorsement guidance with your Taiwan reviewer. <a href="${taiwanDisclosure}">Taiwan Fair Trade Commission endorsement guidance (Chinese)</a></li>
<li><strong>Before publishing.</strong> Approve one version with the agreed language, captions, required label, link and posting date. Record changes, any reshoots and who accepted them.</li>
<li><strong>After publishing.</strong> Save post URLs, screenshots with disclosure, publish timestamp, final file, usage-rights record and agreed reporting captures. Mark which items passed and when corrections are due. Set a deadline for reporting content takedowns or broken links.</li>
<li><strong>Before releasing payment.</strong> Match the contract, invoice or receipt, approved acceptance, tax decision, verified beneficiary and bank record using one campaign ID. Give media operations the rights expiry and shutdown owner.</li>
</ol>
<p>For Taiwanese content slated for paid use, add the account-specific checks in the <a href="/en/insights/meta-partnership-ads-creator-licensing/">Meta Partnership Ads guide</a> to the acceptance record.</p>`]
      ],
      faq: [
        ['Does paying a Taiwan creator from overseas settle the withholding question?', 'Finance still needs the payer and payee status, income source, service location and licensing facts in the relevant jurisdictions. Resolve the treatment and required documents before agreeing the net amount.'],
        ['Can a Taiwan agency invoice for a creator it manages?', 'Confirm the entity named in the agreement is entitled to invoice and collect. Check its authority over posting and licensing, confirm the legal beneficiary, and record how it will document the underlying deliverables.'],
        ['What evidence should release the final payment?', 'Use the acceptance schedule in the contract. Match the approved file, live URL, required disclosure, agreed reporting capture and any usage-rights evidence to the invoice and tax documentation.']
      ]
    },
    ja: {
      title: '台湾クリエイター契約・源泉徴収・納品管理の実務フロー',
      description: '日本企業が台湾クリエイターと契約するときの実務ガイド。契約名義、日台の源泉徴収の確認、繁体字での審査、納品・検収と送金書類を整理します。',
      service: ['/en/services/taiwan-influencer-marketing/', '台湾クリエイター施策の支援サービス（英語）'],
      contact: '日本本社と台湾側の窓口、想定する支払経路、投稿先、納品物と掲載日をお知らせください。',
      sections: [
        ['parties', '契約名義、請求元、権利者を発注前に照合する', `
<p>日本本社から台湾のクリエイターへ直接発注する場合、台湾の事務所と契約する場合、現地代理店に業務を委託する場合で商流を書き分けます。契約当事者、署名権限、請求書類を出す主体、銀行口座の名義、投稿と素材利用を許諾できる権利者を一覧にします。事務所が窓口のときは本人の出演・投稿・素材利用まで約束できる範囲を確認します。</p>
<p>日本語と繁体字の仕様書を突き合わせ、契約の優先言語、一本化した審査窓口、台湾時間での検収期限を決めます。制作費・投稿費・利用料・立替金を分け、請求通貨、送金手数料、税の扱い、検収後の支払期日を発注書に記載します。</p>`],
        ['withholding', '日本側と台湾側で源泉徴収・必要書類を確認する', `
<p>日本本社の経理に、受取人が個人か法人か、税務上の居住地、撮影などの役務の実施地、利用許諾の対象地域、制作と権利使用の対価を渡します。日本の国税庁は非居住者等への支払いで国内源泉所得に該当するものの取扱いを案内しています。国内業務に係る著作権使用料などが含まれる場合は、所得区分や日台民間租税取決めに基づく手続を確認します。台湾法人が契約や支払いに関与する場合は台湾側の申告・扣繳の要否と書類を現地経理に確認し、両側の判断を記録します。</p>
<p>税務担当者と支払総額、実際の受取額、銀行負担、必要な税務居住証明や届出の期限を確定してから発注します。<br><a href="${japanSourceIncome}">国税庁の国内源泉所得の範囲</a><br><a href="${japanWithholding}">国税庁の非居住者等への源泉徴収</a><br><a href="${japanTaiwanTax}">国税庁の日台取決めに関する解説（PDF）</a><br><a href="${taiwanWithholding}">台湾・台北国税局の源泉徴収案内（英語）</a></p>`],
        ['acceptance', '繁体字の承認・検収・送金を一つの案件番号で管理する', `
<ol>
<li>試供品の到着、現地での販売可否、台湾の表記や禁用表現、広告と分かる表示を確認します。<a href="${taiwanDisclosure}">台湾公平交易委員会の薦証広告ガイド（繁体字）</a></li>
<li>構成案と初稿は日本本社と台湾窓口で承認を分担。商品名・字幕・リンク・開示表示を最終版で照合し、修正理由と再提出期限を残します。</li>
<li>投稿URL、台湾時間の公開日時、表示の証跡、納品素材、利用許諾、指定時点の管理画面データを受領し、項目単位で検収します。</li>
<li>契約書、請求書類、検収記録、税務判断、送金明細を案件番号で照合します。配信担当に利用期限と停止責任を引き継ぎます。</li>
</ol>
<p>広告配信を含む場合は<a href="/ja/insights/meta-partnership-ads-creator-licensing/">Meta広告・二次利用許諾ガイド</a>の権限確認を検収表に加えてください。</p>`]
      ],
      faq: [
        ['台湾で撮影した動画に源泉徴収は必要ですか？', '制作の履行地に加え、支払者と受取者の属性、権利使用料の有無、所得の源泉を確認します。適用手続も含め、契約前に管轄の税務担当者に判定を依頼してください。'],
        ['台湾の事務所にまとめて送金できますか？', '事務所が契約上の請求・受領主体であることと、クリエイターの投稿や素材利用を約束できることを文書で確認します。銀行名義が異なる場合は経理審査を経てください。'],
        ['投稿が予定日に遅れた場合、いつ検収しますか？', '事前に延期・代替・キャンセルの条件を契約に入れます。遅延時は台湾時間で新たな公開日と検収日を合意し、支払期日も検収記録に反映します。']
      ]
    }
  }
];
