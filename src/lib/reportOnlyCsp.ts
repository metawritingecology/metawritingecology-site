const PAPER_LOTUS_ROUTE = "/artistic-research/a-missing-angle/";
const PAPER_LOTUS_FRAMES = "frame-src 'self' https://www.youtube-nocookie.com;";

export function setReportOnlyCsp(
  response: Response,
  pathname: string,
  basePolicy: string,
): void {
  const mediaType = response.headers.get("Content-Type")?.split(";", 1)[0]?.trim().toLowerCase();
  const isPaperLotus = pathname === PAPER_LOTUS_ROUTE || pathname === PAPER_LOTUS_ROUTE.slice(0, -1);
  const policy = isPaperLotus && response.status === 200 && mediaType === "text/html"
    ? `${basePolicy} ${PAPER_LOTUS_FRAMES}`
    : basePolicy;

  response.headers.set("Content-Security-Policy-Report-Only", policy);
}
