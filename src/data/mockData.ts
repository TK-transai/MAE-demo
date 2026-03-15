import { Case, Alert, ExtractedData, ReviewComment, ReviewRound, CrossPageAnalysis } from '../types';

export const mockCases: Case[] = [
  {
    id: '1',
    status: 'in_progress',
    productName: 'アセトアミノフェン錠500mg',
    lotNumber: 'LOT-2024-001',
    manufacturingDate: '2024-01-15',
    reviewCompletedDate: null,
    reviewerName: '山田太郎',
    alerts: { critical: 2, warning: 5 },
  },
  {
    id: '2',
    status: 'pending',
    productName: 'イブプロフェンカプセル200mg',
    lotNumber: 'LOT-2024-002',
    manufacturingDate: '2024-01-16',
    reviewCompletedDate: null,
    reviewerName: null,
    alerts: { critical: 0, warning: 3 },
  },
  {
    id: '3',
    status: 'returned',
    productName: 'ロキソプロフェン錠60mg',
    lotNumber: 'LOT-2024-003',
    manufacturingDate: '2024-01-14',
    reviewCompletedDate: null,
    reviewerName: '佐藤花子',
    alerts: { critical: 1, warning: 2 },
  },
  {
    id: '4',
    status: 'completed',
    productName: 'アムロジピン錠5mg',
    lotNumber: 'LOT-2024-004',
    manufacturingDate: '2024-01-10',
    reviewCompletedDate: '2024-01-12',
    reviewerName: '鈴木一郎',
    alerts: { critical: 0, warning: 1 },
  },
  {
    id: '5',
    status: 'completed',
    productName: 'メトホルミン錠250mg',
    lotNumber: 'LOT-2024-005',
    manufacturingDate: '2024-01-08',
    reviewCompletedDate: '2024-01-11',
    reviewerName: '高橋次郎',
    alerts: { critical: 1, warning: 4 },
  },
  {
    id: '6',
    status: 'pending',
    productName: 'オメプラゾールカプセル20mg',
    lotNumber: 'LOT-2024-006',
    manufacturingDate: '2024-01-17',
    reviewCompletedDate: null,
    reviewerName: null,
    alerts: { critical: 3, warning: 2 },
  },
];

export const mockAlerts: Record<string, Alert[]> = {
  '1': [
    {
      id: 'alert-1',
      type: 'error',
      page: 1,
      position: { x: 150, y: 280, width: 200, height: 40 },
      message: '秤量値の記載に修正跡があり、訂正印が確認できません。GMP基準に従った訂正方法での再記載が必要です。',
      status: 'pending',
    },
    {
      id: 'alert-2',
      type: 'error',
      page: 2,
      position: { x: 300, y: 150, width: 180, height: 35 },
      message: '製造温度の記録値（78°C）が規格範囲（65-75°C）を逸脱しています。逸脱報告書の作成が必要です。',
      status: 'pending',
    },
    {
      id: 'alert-3',
      type: 'warning',
      page: 1,
      position: { x: 400, y: 350, width: 150, height: 30 },
      message: '作業者署名の日付が不鮮明です。確認をお願いします。',
      status: 'pending',
    },
    {
      id: 'alert-4',
      type: 'warning',
      page: 2,
      position: { x: 100, y: 420, width: 220, height: 45 },
      message: 'pH測定値の小数点以下桁数が規定と異なります（2桁 → 1桁）。',
      status: 'confirmed',
    },
    {
      id: 'alert-5',
      type: 'warning',
      page: 3,
      position: { x: 250, y: 180, width: 170, height: 38 },
      message: '攪拌時間の記録が空欄になっています。',
      status: 'pending',
    },
    {
      id: 'alert-6',
      type: 'warning',
      page: 3,
      position: { x: 350, y: 300, width: 160, height: 32 },
      message: '使用原料のロット番号が一部判読困難です。',
      status: 'pending',
    },
    {
      id: 'alert-7',
      type: 'warning',
      page: 4,
      position: { x: 180, y: 250, width: 190, height: 40 },
      message: '収率計算の端数処理方法を確認してください。',
      status: 'pending',
    },
  ],
  '3': [
    {
      id: 'alert-8',
      type: 'error',
      page: 1,
      position: { x: 200, y: 300, width: 180, height: 35 },
      message: '原材料の受入検査記録との照合が必要です。',
      status: 'returned',
      comment: '現場にて再確認をお願いします。',
    },
    {
      id: 'alert-9',
      type: 'warning',
      page: 2,
      position: { x: 150, y: 200, width: 200, height: 40 },
      message: '環境モニタリングデータの添付を確認してください。',
      status: 'pending',
    },
    {
      id: 'alert-10',
      type: 'warning',
      page: 2,
      position: { x: 300, y: 380, width: 170, height: 35 },
      message: '作業終了時刻の記載がありません。',
      status: 'pending',
    },
  ],
  '4': [
    {
      id: 'alert-11',
      type: 'warning',
      page: 1,
      position: { x: 250, y: 220, width: 160, height: 30 },
      message: '軽微な記載ミスを確認しました。',
      status: 'confirmed',
    },
  ],
  '5': [
    {
      id: 'alert-12',
      type: 'error',
      page: 1,
      position: { x: 180, y: 350, width: 200, height: 40 },
      message: '計量器の校正記録との整合性を確認しました。',
      status: 'confirmed',
    },
    {
      id: 'alert-13',
      type: 'warning',
      page: 2,
      position: { x: 220, y: 180, width: 175, height: 35 },
      message: '記載フォーマットの軽微な相違。',
      status: 'confirmed',
    },
    {
      id: 'alert-14',
      type: 'warning',
      page: 2,
      position: { x: 300, y: 400, width: 180, height: 38 },
      message: '数値の転記ミスの可能性を確認。',
      status: 'confirmed',
    },
    {
      id: 'alert-15',
      type: 'warning',
      page: 3,
      position: { x: 150, y: 250, width: 190, height: 32 },
      message: '署名欄の記載確認。',
      status: 'confirmed',
    },
    {
      id: 'alert-16',
      type: 'warning',
      page: 3,
      position: { x: 280, y: 320, width: 165, height: 36 },
      message: '計算結果の検証完了。',
      status: 'confirmed',
    },
  ],
};

export const mockExtractedData: Record<string, ExtractedData[]> = {
  '1': [
    { parameter: '製造温度（開始時）', value: '72', unit: '°C', page: 1 },
    { parameter: '製造温度（終了時）', value: '78', unit: '°C', page: 2 },
    { parameter: 'pH値', value: '6.8', unit: '-', page: 2 },
    { parameter: '攪拌速度', value: '150', unit: 'rpm', page: 2 },
    { parameter: '収率', value: '98.5', unit: '%', page: 4 },
    { parameter: '水分含量', value: '2.3', unit: '%', page: 4 },
    { parameter: '溶解時間', value: '45', unit: '分', page: 3 },
    { parameter: '最終重量', value: '1250.5', unit: 'kg', page: 4 },
  ],
  '4': [
    { parameter: '製造温度', value: '70', unit: '°C', page: 1 },
    { parameter: 'pH値', value: '7.2', unit: '-', page: 1 },
    { parameter: '収率', value: '99.1', unit: '%', page: 2 },
    { parameter: '水分含量', value: '1.8', unit: '%', page: 2 },
  ],
  '5': [
    { parameter: '製造温度', value: '68', unit: '°C', page: 1 },
    { parameter: 'pH値', value: '6.5', unit: '-', page: 1 },
    { parameter: '収率', value: '97.8', unit: '%', page: 3 },
    { parameter: '攪拌時間', value: '60', unit: '分', page: 2 },
    { parameter: '乾燥温度', value: '55', unit: '°C', page: 3 },
  ],
};

export const mockComments: Record<string, ReviewComment[]> = {
  '1': [
    {
      id: 'comment-1',
      alertId: 'alert-4',
      author: '山田太郎',
      content: '規格書を確認し、小数点1桁で問題ないことを確認しました。',
      createdAt: '2024-01-15 14:30',
    },
  ],
  '4': [
    {
      id: 'comment-2',
      alertId: 'alert-11',
      author: '鈴木一郎',
      content: '記載ミスは軽微であり、内容に影響がないことを確認。',
      createdAt: '2024-01-12 10:15',
    },
  ],
  '5': [
    {
      id: 'comment-3',
      alertId: 'alert-12',
      author: '高橋次郎',
      content: '校正記録と照合完了。問題なし。',
      createdAt: '2024-01-11 09:45',
    },
    {
      id: 'comment-4',
      alertId: 'alert-13',
      author: '高橋次郎',
      content: '旧フォーマットでの記載だが、内容は適切。',
      createdAt: '2024-01-11 10:00',
    },
  ],
};

export const analysisSteps = [
  { id: 1, message: '通信路の秘匿化完了（VPN経由）', completed: false },
  { id: 2, message: 'ページ構造解析中...', completed: false },
  { id: 3, message: '手書き文字の文脈を解釈中...', completed: false },
  { id: 4, message: '訂正ルールの整合性確認中...', completed: false },
  { id: 5, message: '解析完了', completed: false },
];

export const mockReviewRound: ReviewRound = {
  round: 2,
  totalRounds: 3,
  reviewerName: '山田太郎',
  role: '品質管理部 主任',
};

export const mockCrossPageAnalysis: Record<string, CrossPageAnalysis> = {
  '1': {
    consistencyChecks: [
      {
        item: '製造温度の整合性',
        status: 'error',
        detail: 'ページ1の開始温度（72°C）は規格内ですが、ページ2の終了温度（78°C）が規格範囲（65-75°C）を逸脱しています。温度上昇の原因調査が必要です。',
      },
      {
        item: 'ロット番号の一貫性',
        status: 'warning',
        detail: 'ページ3で使用原料のロット番号が判読困難な箇所があります。他ページの記載と照合して確認してください。',
      },
      {
        item: '作業者署名の連続性',
        status: 'warning',
        detail: 'ページ1の署名日付が不鮮明です。全ページの署名日付・時刻の連続性を確認してください。',
      },
      {
        item: '計算値の検証',
        status: 'ok',
        detail: '収率（98.5%）と最終重量（1250.5kg）の計算は原材料投入量と整合しています。',
      },
    ],
    statistics: {
      totalAlerts: 7,
      criticalCount: 2,
      warningCount: 5,
      resolvedCount: 1,
      pendingCount: 6,
    },
    overallAssessment: '本製造記録には重要な逸脱が1件（製造温度の規格逸脱）確認されています。逸脱報告書の作成と原因調査が必須です。また、GMP基準に準拠した訂正方法の不備が1件あり、再記載が必要です。その他、記載の不鮮明さや空欄など5件の軽微な指摘があります。製造温度の逸脱については、製品品質への影響評価を実施し、出荷判定に反映する必要があります。',
  },
};
