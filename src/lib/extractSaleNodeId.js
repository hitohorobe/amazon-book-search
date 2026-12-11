// セール・特集ページのURL(またはnode id)から、セールのnode idを取り出す。
// 次のどのページのURLを貼っても同じnode idになる(例: Kindleのクリスマスセール)。
// ・エントランス   /amz-books/book-deals/?node=224780732051&navNode=224780732051
// ・もっと見る     /b?&node=224780732051
// ・全ての結果     /s?i=digital-text&srs=224780732051&rh=n%3A224780732051
// 取り出せないときはnullを返す。
const NODE_ID = /^\d+$/;

export function extractSaleNodeId(input) {
  const text = (input || '').trim();
  if (!text) return null;
  if (NODE_ID.test(text)) return text;

  let url;
  try {
    url = new URL(text, 'https://www.amazon.co.jp');
  } catch {
    return null;
  }
  const params = url.searchParams;

  // rhは「n:224780732051,p_xx:...」の形なので、先頭側のn:の値を取る
  const rhNode = (params.get('rh') || '').match(/(?:^|,)n:(\d+)/)?.[1];

  const candidates = [
    params.get('srs'),
    params.get('bbn'),
    params.get('node'),
    params.get('navNode'),
    rhNode,
  ];
  return candidates.find((c) => c && NODE_ID.test(c)) || null;
}
