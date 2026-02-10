import { useState, useCallback, useMemo, useEffect } from "react";

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = "simple-note-app-notes";

function createDummyNotes(): Note[] {
  const now = Date.now();
  const DAY = 86400000;
  const HOUR = 3600000;

  const dummies: { title: string; content: string; daysAgo: number; hoursAgo?: number }[] = [
    {
      title: "週次ミーティングメモ",
      content: "<h2>議題</h2><ul><li>Q1 の振り返り</li><li>Q2 のOKR策定</li><li>新メンバーのオンボーディング</li></ul><p>次回は金曜 15:00 に設定。</p>",
      daysAgo: 0, hoursAgo: 2,
    },
    {
      title: "買い物リスト",
      content: "<ul><li>牛乳</li><li>卵</li><li>食パン</li><li>トマト缶 x3</li><li>オリーブオイル</li><li>バジル</li></ul>",
      daysAgo: 0, hoursAgo: 5,
    },
    {
      title: "React useEffect のベストプラクティス",
      content: "<p>依存配列には必要最小限の値だけ入れる。</p><h3>クリーンアップ</h3><p>イベントリスナーやタイマーは必ず <code>return</code> でクリーンアップする。</p><p>参考: <strong>React 公式ドキュメント</strong></p>",
      daysAgo: 0, hoursAgo: 8,
    },
    {
      title: "読書メモ: 「思考の整理学」",
      content: "<p>外山滋比古著。忘れることの重要性について。</p><blockquote><p>「考えるとは忘れることである」</p></blockquote><p>アイデアは寝かせると良い。朝一番に見返すのが効果的。</p>",
      daysAgo: 1, hoursAgo: 3,
    },
    {
      title: "プロジェクト進捗",
      content: "<h3>フロントエンド</h3><ul><li>ログイン画面 → 完了</li><li>ダッシュボード → 80%</li><li>設定画面 → 未着手</li></ul><h3>バックエンド</h3><p>API設計レビュー待ち。木曜までに完了予定。</p>",
      daysAgo: 1, hoursAgo: 6,
    },
    {
      title: "映画リスト 2026",
      content: "<ol><li>インターステラー（再視聴）</li><li>ブレードランナー 2049</li><li>万引き家族</li><li>パラサイト</li><li>ドライブ・マイ・カー</li></ol><p>週末に1本ずつ観る。</p>",
      daysAgo: 1,
    },
    {
      title: "TypeScript 型パズル",
      content: "<p><code>Omit&lt;T, K&gt;</code> と <code>Pick&lt;T, K&gt;</code> の使い分け。</p><p>条件型 <code>T extends U ? X : Y</code> でユニオンを分配する仕組みを復習する。</p>",
      daysAgo: 2, hoursAgo: 1,
    },
    {
      title: "ジム トレーニングメニュー",
      content: "<h3>月・木: 上半身</h3><ul><li>ベンチプレス 60kg x 8rep x 3set</li><li>ラットプルダウン 50kg x 10rep x 3set</li><li>ダンベルカール 12kg x 12rep x 3set</li></ul><h3>火・金: 下半身</h3><ul><li>スクワット 80kg x 8rep x 3set</li><li>レッグプレス 100kg x 10rep x 3set</li></ul>",
      daysAgo: 2,
    },
    {
      title: "新しいカフェ発見",
      content: "<p>渋谷のBLUE BOTTLE近くにある「ABOUT LIFE COFFEE」。</p><p>ラテが美味しい。Wi-Fiあり、電源あり。作業に最適。</p><p>営業時間: 8:00-20:00</p>",
      daysAgo: 2, hoursAgo: 4,
    },
    {
      title: "Git コマンド早見表",
      content: "<ul><li><code>git stash</code> - 変更を一時退避</li><li><code>git cherry-pick &lt;hash&gt;</code> - 特定コミットを適用</li><li><code>git rebase -i HEAD~3</code> - 直近3コミットを整理</li><li><code>git bisect</code> - バグの原因コミットを二分探索</li></ul>",
      daysAgo: 3,
    },
    {
      title: "旅行計画: 京都",
      content: "<h2>3月の3連休</h2><h3>1日目</h3><p>嵐山竹林 → 天龍寺 → 渡月橋</p><h3>2日目</h3><p>伏見稲荷 → 清水寺 → 祇園散策</p><h3>3日目</h3><p>金閣寺 → 龍安寺 → 北野天満宮</p><p>宿泊: 四条烏丸のホテル</p>",
      daysAgo: 3, hoursAgo: 2,
    },
    {
      title: "アイデアメモ: サイドプロジェクト",
      content: "<p>習慣トラッカーアプリを作りたい。</p><ul><li>カレンダービューで連続日数を可視化</li><li>リマインダー通知</li><li>統計グラフ（週/月単位）</li></ul><p>技術スタック: Next.js + Supabase</p>",
      daysAgo: 3, hoursAgo: 8,
    },
    {
      title: "レシピ: ペペロンチーノ",
      content: "<h3>材料（1人前）</h3><ul><li>パスタ 100g</li><li>にんにく 2片</li><li>唐辛子 1本</li><li>オリーブオイル 大さじ3</li><li>塩 適量</li></ul><h3>手順</h3><ol><li>にんにくをスライスし、オリーブオイルで弱火で炒める</li><li>唐辛子を加えて香りを出す</li><li>茹で汁を加えて乳化させる</li><li>茹でたパスタを和える</li></ol>",
      daysAgo: 4,
    },
    {
      title: "デザインインスピレーション",
      content: "<p>Linearのダッシュボードが素晴らしい。</p><ul><li>モノクロベースで洗練されている</li><li>キーボードショートカットが充実</li><li>アニメーションが控えめで上品</li></ul><p>Notionのブロックエディタも参考にしたい。</p>",
      daysAgo: 4, hoursAgo: 3,
    },
    {
      title: "1on1 メモ（田中さん）",
      content: "<h3>フィードバック</h3><p>コードレビューのスピードが上がった。テストカバレッジも改善。</p><h3>課題</h3><p>設計段階での相談をもっと早めにしてほしい。</p><h3>アクション</h3><ul><li>設計ドキュメントを事前共有する</li><li>週1のペアプロを試す</li></ul>",
      daysAgo: 5,
    },
    {
      title: "Podcast おすすめ",
      content: "<ol><li><strong>Rebuild</strong> - 技術系トーク</li><li><strong>EM.FM</strong> - エンジニアリングマネジメント</li><li><strong>Off Topic</strong> - テック・スタートアップ</li><li><strong>backspace.fm</strong> - ガジェット</li></ol>",
      daysAgo: 5, hoursAgo: 6,
    },
    {
      title: "引越しTODO",
      content: "<ul><li>不動産屋に連絡（3月末退去）</li><li>電気・ガス・水道の解約手続き</li><li>転出届を提出</li><li>ネット回線の移転手続き</li><li>荷造り用ダンボール購入</li><li>引越し業者の見積もり（3社比較）</li></ul>",
      daysAgo: 5,
    },
    {
      title: "CSS Grid チートシート",
      content: "<p><code>grid-template-columns: repeat(3, 1fr);</code></p><p><code>grid-gap: 1rem;</code></p><p><code>place-items: center;</code> で縦横中央揃え。</p><p>Flexboxとの使い分け: 1次元→Flex、2次元→Grid</p>",
      daysAgo: 6,
    },
    {
      title: "誕生日プレゼント候補",
      content: "<p>彼女の誕生日（3/15）</p><ul><li>Aesop のハンドクリーム</li><li>ブルーボトルのコーヒー豆セット</li><li>革のブックカバー</li><li>美術館のペアチケット</li></ul><p>予算: 1万円前後</p>",
      daysAgo: 6, hoursAgo: 4,
    },
    {
      title: "Vim 操作メモ",
      content: "<ul><li><code>ciw</code> - 単語を置換</li><li><code>dd</code> - 行削除</li><li><code>yy</code> - 行コピー</li><li><code>gg</code> / <code>G</code> - ファイル先頭/末尾</li><li><code>:s/old/new/g</code> - 行内一括置換</li><li><code>:%s/old/new/g</code> - ファイル全体置換</li></ul>",
      daysAgo: 7,
    },
    {
      title: "確定申告メモ",
      content: "<p>期限: 3月15日</p><h3>必要書類</h3><ul><li>源泉徴収票</li><li>医療費の領収書</li><li>ふるさと納税の証明書</li><li>副業の収支内訳書</li></ul><p>e-Tax でオンライン提出予定。マイナンバーカード必要。</p>",
      daysAgo: 7, hoursAgo: 2,
    },
    {
      title: "英語学習メモ",
      content: "<h3>今日の表現</h3><ul><li><strong>take it for granted</strong> - 当然のことと思う</li><li><strong>off the top of my head</strong> - ぱっと思いつく限り</li><li><strong>get the hang of</strong> - コツをつかむ</li></ul><p>毎日15分のシャドーイング継続中。</p>",
      daysAgo: 8,
    },
    {
      title: "Docker メモ",
      content: "<p><code>docker compose up -d</code> でバックグラウンド起動。</p><p><code>docker exec -it container_name bash</code> でコンテナに入る。</p><p>ボリュームのクリーンアップ: <code>docker system prune -a --volumes</code></p><p>注意: 本番環境で <code>prune</code> は絶対NG。</p>",
      daysAgo: 9,
    },
    {
      title: "植物の水やりスケジュール",
      content: "<ul><li><strong>モンステラ</strong> - 週1回（土の表面が乾いたら）</li><li><strong>サンスベリア</strong> - 2週間に1回</li><li><strong>ポトス</strong> - 週2回</li><li><strong>多肉植物</strong> - 月2回</li></ul><p>冬場は頻度を減らす。葉水は毎日。</p>",
      daysAgo: 10,
    },
    {
      title: "ミーティングアジェンダ テンプレート",
      content: "<h2>会議名: ___</h2><h3>参加者</h3><p>___</p><h3>議題</h3><ol><li>前回のアクションアイテム確認</li><li>今週の進捗共有</li><li>課題・ブロッカーの共有</li><li>次のアクション決定</li></ol><h3>決定事項</h3><p>___</p>",
      daysAgo: 11,
    },
    {
      title: "おすすめ技術書リスト",
      content: "<ol><li>リーダブルコード</li><li>Clean Architecture</li><li>プログラミング TypeScript</li><li>Web API The Good Parts</li><li>マイクロサービスアーキテクチャ</li><li>データ指向アプリケーションデザイン</li></ol><p>まずはClean Architectureから読み始める。</p>",
      daysAgo: 12,
    },
    {
      title: "家計簿 2月",
      content: "<h3>固定費</h3><ul><li>家賃: ¥85,000</li><li>光熱費: ¥12,000</li><li>通信費: ¥8,000</li><li>サブスク: ¥5,000</li></ul><h3>変動費（目標）</h3><ul><li>食費: ¥40,000</li><li>交際費: ¥20,000</li><li>趣味: ¥15,000</li></ul><p>合計目標: ¥185,000</p>",
      daysAgo: 13,
    },
    {
      title: "Tailwind CSS Tips",
      content: "<ul><li><code>truncate</code> でテキスト省略</li><li><code>sr-only</code> でスクリーンリーダー専用テキスト</li><li><code>ring-2 ring-offset-2</code> でフォーカスリング</li><li><code>group</code> + <code>group-hover:</code> で親要素のホバーに反応</li></ul><p>v4 では CSS変数ベースの設計に完全移行。</p>",
      daysAgo: 14,
    },
    {
      title: "朝のルーティン",
      content: "<ol><li>6:30 起床</li><li>6:35 コップ1杯の水</li><li>6:40 ストレッチ（10分）</li><li>6:50 シャワー</li><li>7:10 朝食</li><li>7:30 英語学習（15分）</li><li>7:45 身支度</li><li>8:00 出発</li></ol><p>夜更かしせず23:00には就寝すること。</p>",
      daysAgo: 14, hoursAgo: 5,
    },
    {
      title: "APIエラーハンドリング設計",
      content: "<h3>エラーレスポンス形式</h3><p><code>{\"error\": {\"code\": \"NOT_FOUND\", \"message\": \"...\"}}</code></p><h3>HTTP ステータスコード</h3><ul><li>400 - バリデーションエラー</li><li>401 - 認証エラー</li><li>403 - 権限エラー</li><li>404 - リソース未発見</li><li>500 - サーバーエラー</li></ul><p>フロントではトースト通知で表示。リトライは500系のみ。</p>",
      daysAgo: 15,
    },
  ];

  return dummies.map((d, i) => {
    const updatedAt = now - d.daysAgo * DAY - (d.hoursAgo ?? 0) * HOUR - i * 60000;
    return {
      id: `seed-${i}-${Math.random().toString(36).slice(2, 8)}`,
      title: d.title,
      content: d.content,
      createdAt: updatedAt - HOUR,
      updatedAt,
    };
  });
}

function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Note[];
      if (parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore parse errors
  }
  // Seed with dummy data on first load
  const dummies = createDummyNotes();
  saveNotes(dummies);
  return dummies;
}

function saveNotes(notes: Note[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function stripHtml(html: string): string {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
}

function isSameDay(timestamp: number, date: Date): boolean {
  const d = new Date(timestamp);
  return (
    d.getFullYear() === date.getFullYear() &&
    d.getMonth() === date.getMonth() &&
    d.getDate() === date.getDate()
  );
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotes);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDate, setFilterDate] = useState<Date | undefined>(new Date());

  // Persist notes to localStorage whenever they change
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const selectedNote = useMemo(
    () => notes.find((n) => n.id === selectedId) ?? null,
    [notes, selectedId]
  );

  // Dates that have notes (for calendar highlighting)
  const noteDates = useMemo(() => {
    const dates = new Set<string>();
    for (const note of notes) {
      const d = new Date(note.createdAt);
      dates.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
    }
    return dates;
  }, [notes]);

  const hasNotesOnDate = useCallback(
    (date: Date): boolean => {
      return noteDates.has(
        `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
      );
    },
    [noteDates]
  );

  const filteredNotes = useMemo(() => {
    let result = [...notes];

    // Filter by date (notes belong to their creation date)
    if (filterDate) {
      result = result.filter((note) => isSameDay(note.createdAt, filterDate));
    }

    // Filter by search query
    const query = searchQuery.toLowerCase().trim();
    if (query) {
      result = result.filter((note) => {
        const titleMatch = note.title.toLowerCase().includes(query);
        const contentMatch = stripHtml(note.content)
          .toLowerCase()
          .includes(query);
        return titleMatch || contentMatch;
      });
    }

    return result.sort((a, b) => b.updatedAt - a.updatedAt);
  }, [notes, searchQuery, filterDate]);

  // When filterDate changes, auto-select the first note in the list
  useEffect(() => {
    if (filterDate && filteredNotes.length > 0) {
      setSelectedId(filteredNotes[0].id);
    } else if (filterDate && filteredNotes.length === 0) {
      setSelectedId(null);
    }
  }, [filterDate, filteredNotes]);

  const createNote = useCallback(() => {
    const now = Date.now();
    const newNote: Note = {
      id: generateId(),
      title: "",
      content: "",
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [newNote, ...prev]);
    setSelectedId(newNote.id);
    return newNote;
  }, []);

  const updateNote = useCallback(
    (id: string, updates: Partial<Pick<Note, "title" | "content">>) => {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === id
            ? { ...note, ...updates, updatedAt: Date.now() }
            : note
        )
      );
    },
    []
  );

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => prev.filter((note) => note.id !== id));
      if (selectedId === id) {
        setSelectedId(null);
      }
    },
    [selectedId]
  );

  const selectNote = useCallback((id: string | null) => {
    setSelectedId(id);
  }, []);

  return {
    notes: filteredNotes,
    selectedNote,
    selectedId,
    searchQuery,
    setSearchQuery,
    filterDate,
    setFilterDate,
    hasNotesOnDate,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  };
}
