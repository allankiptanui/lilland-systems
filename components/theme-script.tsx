export function ThemeScript() {
  const code = `(function(){try{
    var k='lilland:settings';
    var s=JSON.parse(localStorage.getItem(k)||'{}');
    var theme=s.theme||'system';
    var resolved=theme;
    if(theme==='system'){resolved=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
    var h=document.documentElement;
    h.setAttribute('data-theme',resolved);
    h.setAttribute('data-accent',s.accent||'gold');
    h.setAttribute('data-fontsize',s.fontSize||'comfortable');
    h.setAttribute('data-reduce-motion',s.reduceMotion?'true':'false');
  }catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} suppressHydrationWarning />;
}
