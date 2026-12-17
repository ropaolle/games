import os
import requests
import json
from psnawp_api import PSNAWP
from psnawp_api.models.trophies.trophy_constants import PlatformType
from psnawp_api.models.search import SearchDomain

# Din 64-tecken långa NPSSO-kod
NPSSO_TOKEN = "MkNRKh9z7EDCifCA16B7iCUS3r5ln0EU299Vph3yNAigxkvChRTe2UWEqiIAliPz"

# Misslyckade nedladdningar: ['CUSA33151', 'CUSA47498', 'CUSA29547', 'CUSA03328', 'CUSA32184', 'CUSA45600', 'CUSA30423', 'CUSA15235', 'SLUS20666', 'SLUS21397', 'CUSA40840', 'CUSA48223', 'CUSA33818', 'SCUS94221', 'CUSA48840', 'CUSA33834', 'CUSA33838', 'CUSA24967', 'CUSA35633', 'CUSA50469', 'CUSA42678', 'CUSA12771', 'CUSA35974', 'CUSA10065', 'CUSA11258', 'CUSA23253', 'CUSA36342', 'CUSA05996', 'CUSA37521', 'CUSA33874', 'CUSA45894', 'CUSA49313', 'CUSA27145', 'CUSA36843', 'CUSA42371', 'CUSA26054', 'CUSA31579', 'CUSA28607', 'CUSA20601', 'CUSA51101', 'CUSA45506', 'CUSA29190', 'CUSA31559', 'CUSA26968', 'CUSA32706']
TITLE_IDS = ["CUSA19620","CUSA10812","CUSA03364","CUSA05869","CUSA03440","CUSA00010","CUSA33151","CUSA09311","CUSA05625","CUSA18522","CUSA16473","CUSA37321","CUSA10606","CUSA01414","CUSA47498","CUSA01764","CUSA03985","CUSA01401","CUSA02500","CUSA13434","CUSA11302","CUSA29547","CUSA08542","CUSA00339","CUSA08336","CUSA03328","CUSA11834","CUSA11454","CUSA03167","CUSA23470","CUSA07399","CUSA32184","CUSA16596","CUSA45600","CUSA09175","CUSA11260","CUSA30423","CUSA15235","CUSA08344","CUSA01799","CUSA26591","SLUS20666","SLUS21397","CUSA02629","CUSA40840","CUSA03642","CUSA02218","CUSA02762","CUSA00220","CUSA05170","CUSA18600","CUSA07340","CUSA08010","CUSA48223","CUSA01608","CUSA19037","CUSA03448","CUSA00462","CUSA05904","CUSA15717","CUSA03309","CUSA00382","CUSA33818","CUSA05532","CUSA08918","SCUS94221","CUSA48840","CUSA33834","CUSA33838","CUSA07211","CUSA01615","CUSA04107","CUSA00092","CUSA15716","CUSA24967","CUSA35633","CUSA50469","CUSA07408","CUSA34384","CUSA24769","CUSA00419","CUSA03694","CUSA02900","CUSA07098","CUSA00151","CUSA27387","CUSA42678","CUSA07511","CUSA18201","CUSA04126","CUSA12771","CUSA10237","CUSA18646","CUSA16403","CUSA32884","CUSA02754","CUSA16742","CUSA35974","CUSA00470","CUSA24853","CUSA10065","CUSA11258","CUSA12031","CUSA06460","CUSA00083","CUSA13794","CUSA08283","CUSA23978","CUSA24801","CUSA00473","CUSA02703","CUSA14519","CUSA24103","CUSA02299","CUSA19500","CUSA02684","CUSA05597","CUSA00725","CUSA07708","CUSA10138","CUSA23253","CUSA36342","CUSA15938","CUSA09243","CUSA04480","CUSA05996","CUSA07113","CUSA15532","CUSA04841","CUSA27090","CUSA05010","CUSA36274","CUSA05083","CUSA09929","CUSA09920","CUSA35021","CUSA37521","CUSA33874","CUSA17416","CUSA45894","CUSA49313","CUSA27145","CUSA01047","CUSA00069","CUSA36843","CUSA03041","CUSA05868","CUSA05794","CUSA02195","CUSA42371","CUSA26054","CUSA02353","CUSA31579","CUSA13801","CUSA08809","CUSA10872","CUSA28607","CUSA12279","CUSA12280","CUSA12289","CUSA26738","CUSA01867","CUSA03174","CUSA01111","CUSA01829","CUSA16164","CUSA17425","CUSA04311","CUSA04696","CUSA20601","CUSA12085","CUSA12539","CUSA06840","CUSA06077","CUSA31951","CUSA24899","CUSA13529","CUSA18065","CUSA25754","CUSA00562","CUSA51101","CUSA00740","CUSA13643","CUSA30113","CUSA10195","CUSA00792","CUSA19445","CUSA45506","CUSA29190","CUSA13689","CUSA06819","CUSA31559","CUSA00315","CUSA01256","CUSA03048","CUSA05725","CUSA04263","CUSA08960","CUSA00909","CUSA04027","CUSA00107","CUSA00642","CUSA17050","CUSA00234","CUSA09869","CUSA26968","CUSA00341","CUSA07737","CUSA08801","CUSA32706","CUSA02532","CUSA10416","CUSA00479","CUSA10776","CUSA03144","CUSA13339","CUSA04294","CUSA06886","CUSA04647","CUSA04552","CUSA09660","CUSA16734","CUSA14971"]
# TITLE_IDS = ["CUSA24769", "CUSA16596"]

OUTPUT_DIR = "ps4_covers"
OUTPUT_DIR2 = "ps4_images"
os.makedirs(OUTPUT_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR2, exist_ok=True)

FAILED_DOWNLOADS = []  # Lista för att hålla koll på misslyckade nedladdningar

def download_image(url: str, filepath: str):
    response = requests.get(url, timeout=15)
    response.raise_for_status()
    with open(filepath, "wb") as f:
        f.write(response.content)

def get_formtted_id(title_id: str) -> str:
    # Sonys API kräver _00 efter CUSA-koden
    return f"{title_id}_00" if not title_id.endswith("_00") else title_id

def get_covers(title_ids: str):
    for title_id in TITLE_IDS:
        formatted_id = get_formtted_id(title_id)
        print(f"Hämtar data för {title_id}...", end="")

        try:
            # img_url = "https://store.playstation.com/store/api/chihiro/00_09_000/titlecontainer/SE/en/999/CUSA26968_00/image?w=800&h=800"                        
            img_url = f"https://store.playstation.com/store/api/chihiro/00_09_000/titlecontainer/SE/en/999/{formatted_id}/image"
            filename = f"{title_id}.jpg"
            filepath = os.path.join(OUTPUT_DIR, filename)
            download_image(img_url, filepath)
            print(f"OK")

        except Exception as e:
            print(f"Error") # {e}
            FAILED_DOWNLOADS.append(title_id)

    print(f"\nMisslyckade nedladdningar: {FAILED_DOWNLOADS}\n")

def get_genres(title_ids: str):
    psnawp = PSNAWP(NPSSO_TOKEN)

    for title_id in TITLE_IDS:
        formatted_id = get_formtted_id(title_id)
        print(f"Hämtar data för {title_id}...", end="")

        # search_results = psnawp.search(
        #     search_query="Tunic", 
        #     search_domain=SearchDomain.FULL_GAMES
        # )

        # for item in search_results:
        #     result = item["result"]
        #     print("Namn:", result.get("invariantName"))
        #     print("Title ID:", result.get("titleId"))
        #     print("-" * 30)


        try:
            # Skapa ett GameTitle-objekt för PS4
            game = psnawp.game_title(title_id=formatted_id, platform=PlatformType.PS4)
            details_list = game.get_details()

            if not details_list:
                print(f"  Ingen träff för {title_id}.")
                continue

            # print(details_list)         
            # with open("game_details.json", "w", encoding="utf-8") as json_file:
            #     json.dump(details_list, json_file, indent=4, ensure_ascii=False)             
            
            # Loopa igenom returnerade poster och hämta bilderna
            for details in details_list:
                name = details.get("defaultProduct", {}).get("name", "")                
                genres = details.get("defaultProduct", {}).get("genres", [])
                genres_string = ",".join(genres)
                print(f" {name}: {genres_string}")

        except Exception as e:
            print(f" ERROR")
            # print(f"  Fel vid hämtning av {title_id}: {e}")


def get_images(title_ids: str):
    psnawp = PSNAWP(NPSSO_TOKEN)

    for title_id in TITLE_IDS:
        formatted_id = get_formtted_id(title_id)
        print(f"Hämtar data för {title_id}...", end="")
        
        try:
            # Skapa ett GameTitle-objekt för PS4
            game = psnawp.game_title(title_id=formatted_id, platform=PlatformType.PS4)
            details_list = game.get_details()

            if not details_list:
                print(f"  Ingen träff för {title_id}.")
                continue    

            # Loopa igenom returnerade poster och hämta bilderna
            for details in details_list:
                images = details.get("media", {}).get("images", [])

                if not images:
                    print(f"  Inga bilder hittades i posten för {title_id}.")
                    continue

                for idx, img in enumerate(images):
                    img_url = img.get("url")
                    img_type = img.get("type", f"img_{idx}")
                    if not img_url:
                        continue

                    ext = ".png" if ".png" in img_url.lower() else ".jpg"
                    filename = f"{title_id}_{img_type}{ext}"
                    filepath = os.path.join(OUTPUT_DIR2, filename)

                    download_image(img_url, filepath)
                    print(f"  Sparade: {filename}")

            # print(f"OK")

        except Exception as e:
            # print(f" ERROR")
            print(f"  Fel vid hämtning av {title_id}: {e}")
            FAILED_DOWNLOADS.append(title_id)

    print(f"\nMisslyckade nedladdningar: {FAILED_DOWNLOADS}\n")

def get_date(title_ids: str):
    psnawp = PSNAWP(NPSSO_TOKEN)
    json_data = []

    for title_id in TITLE_IDS:
        formatted_id = get_formtted_id(title_id)
        print(f"Hämtar data för {title_id}...", end="")

        try:
            # Skapa ett GameTitle-objekt för PS4
            game = psnawp.game_title(title_id=formatted_id, platform=PlatformType.PS4)
            details_list = game.get_details()

            if not details_list:
                print(f"  Ingen träff för {title_id}.")
                continue

            for details in details_list:
                releaseDate = details.get("releaseDate", {"date": ""}).get("date", "")    
                # print(releaseDate[:10])

                descriptions = details.get("descriptions", [])
                long_desc = next(
                    (item.get("desc") for item in descriptions if item.get("type") == "LONG"),
                    None,
                )
                # print(long_desc[:50])

                json_data.append({"id": title_id, "date": releaseDate[:10], "synopsis":long_desc})

            print(f"OK")

        except Exception as e:
            print(f" ERROR")
            # print(f"  Fel vid hämtning av {title_id}: {e}")
            FAILED_DOWNLOADS.append(title_id)

    with open("json_data.json", "w", encoding="utf-8") as json_file:
        json.dump(json_data, json_file, indent=4, ensure_ascii=False) 

    print(f"\nMisslyckade nedladdningar: {FAILED_DOWNLOADS}\n")    


def main():
    # get_covers(TITLE_IDS)
    # get_images(TITLE_IDS)
    # get_genres(TITLE_IDS)
    get_date(TITLE_IDS)


    # import json

    # with open("game_details.json", "r", encoding="utf-8") as json_file:
    #   data = json.load(json_file)

    # Note: game.get_details() usually returns a list of dictionaries.
    # If your root JSON is a list, access the first item with data[0]:
    # game_data = data[0] if isinstance(data, list) else data
    
    

    # 2. Find the description where "type" is "LONG"
    # descriptions = game_data.get("descriptions", [])
    # long_desc = next(
    #     (item.get("desc") for item in descriptions if item.get("type") == "LONG"),
    #     None,
    # )

    # for key, value in game_data.items():
    #   if key == "releaseDate": # and isinstance(value, str):
    #       print(value)


    # releaseDate = game_data.get("releaseDate", {"date": ""}).get("date", "")[:10]
    # long_desc = next(
    #     (item.get("desc") for item in releaseDate if item.get("type") == "LONG"),
    #     None,
    # )
    # print(releaseDate)


if __name__ == "__main__":
    main()
