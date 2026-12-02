//=============================================================================
// KoreanFontPreload.js
//=============================================================================
/*:
 * @plugindesc Loads the Korean (Hangul) part of GameFont before the title
 * screen, so the first Korean text is not drawn in a fallback font.
 * @author Korean localisation
 *
 * @help
 * gamefont.css loads Hangul from FelvidekHangul-Regular.ttf only for Korean
 * characters (unicode-range). Browsers load such fonts lazily, so this
 * plugin asks for them during boot and waits until they are ready.
 * No parameters. Place it anywhere in the plugin list.
 */
(function() {
    var ready = false;
    try {
        if (document.fonts && document.fonts.load) {
            document.fonts.load('28px GameFont', '가나다').then(function() {
                ready = true;
            }, function() {
                ready = true;
            });
            setTimeout(function() { ready = true; }, 5000);
        } else {
            ready = true;
        }
    } catch (e) {
        ready = true;
    }

    var _Scene_Boot_isReady = Scene_Boot.prototype.isReady;
    Scene_Boot.prototype.isReady = function() {
        return ready && _Scene_Boot_isReady.call(this);
    };
})();
