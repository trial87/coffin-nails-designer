# Coffin Nails — Custom Gel Nail Designer

Interactive gel nail design studio for **Coffin Nails** by **Kristin Tackett** (Kingsport, TN).

- **Live Designer**: https://trial87.github.io/coffin-nails-designer/
- **Main Studio Website**: https://trial87.github.io/coffin-nails/

## Features
- Interactive 5-nail hand studio (customize all 5 nails together or tap individual nails for accent nails)
- **Nail Length Slider** (**Short \$50**, **Medium \$55**, **Long \$60**, **XL \$65**) with smooth live canvas scaling
- **Skin Tone Preview** (5 natural skin tones: *Porcelain*, *Warm Light*, *Golden Tan*, *Caramel*, *Espresso*)
- **Live Studio Price & Art Tier Estimator** automatically matching Kristin's published rates (**Dominion +\$10**, **Virtue +\$20**, **Throne +\$30**, **Seraph +\$40+**, plus **3+ colors +\$5**)
- **Inspire Me Randomizer** generating cohesive single-matching-color sets with harmonious high-contrast accents
- **Consultation Card PNG Export** (with optional client name, length, shape, art tier, and estimated price) & strictly validated URL hash sharing (`#d=...`)
- Full Coffin Nails security architecture: strict CSP, zero `innerHTML`, frozen IIFE config, outbound URL allowlist, clickjacking frame guard, drag/drop blocker, in-app browser breakout banner, and live `MutationObserver` DOM integrity guard.
