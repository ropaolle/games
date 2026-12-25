# Games

Game covers and overviews.

## Publishing

The site is deployed to [GitHub Pages](https://ropaolle.github.io/games/) by the
GitHub Actions workflow whenever changes are pushed to `main`. To enable
deployment, set **Settings → Pages → Build and deployment → Source** to
**GitHub Actions**. You can also start a deployment manually from the Actions tab.

## Links

- [Tailwind colors](https://tailwindcolor.com/)
- [Tailwind Examples](https://estevanmaito.github.io/tailwind-starter-kit/docs/alerts)
- [SVG Icons](https://www.svgrepo.com/vectors/game/multicolor/3)

## Todo

- [ ] Used tokens 34%
- [ ] Publish to CloudFlare.
  - [ ] Add option to update the games.json file.
- [x] Digital 7-segment font and clock.  
- [x] Add list view.
- [x] Select games and filter on selected games or generate a list if game ids.
- [x] Convert the filter logic to React?  
- [x] Set size based on displayed games.
- [x] Add generic anchor component `<Link href="." />` that uses a slot.
- [x] Cleanup the filter component. Keep as it is.

## Download PS4 covers

Python script som laddar ner omslagsbilder till PS4 spel från PSN. Jag kan använda mina egna behörighetskoder. Scriptet ska hämta alla omslag baserat på en list med TITLE-ID av typen CUSA24767, CUSA16596, CUSA15717, CUSA00419.

- [Covers](https://cdn.mobygames.com/covers/3778724-littlebigplanet-3-playstation-3-front-cover.jpg)

- Gå till `https://www.playstation.com/` och logga in.
- Gå till `https://ca.account.sony.com/api/v1/ssocookie`, kopiera `npsso` och lägg in den i scriptet.

```sh
cd .cover-download
python3 -m venv venv
source venv/bin/activate
# pip install psnawp requests
python dlps4.py
```
