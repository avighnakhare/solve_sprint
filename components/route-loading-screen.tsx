export function RouteLoadingScreen() {
  return <div className="route-loader site-container" role="status" aria-live="polite" aria-busy="true">
    <span className="eyebrow">SolveSprint</span>
    <p>Loading the next page…</p>
    <div className="loading-placeholder" aria-hidden="true"><span /><span /><span /></div>
  </div>;
}
