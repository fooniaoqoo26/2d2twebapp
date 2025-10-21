import requests
from bs4 import BeautifulSoup
import json
import os
import pandas as pd

for y in range(23, 26):
    for q in range(1, 5):
        for m in range(1, 4):
            # for w in range(1, 4):
                try:
                    index = 0
                    start_question_list = []
                    # url = f'https://duong-len-dinh-olympia.fandom.com/vi/wiki/Olympia_{y}/Tuần_{w}_Tháng_{m}_Quý_{q}'
                    url = f'https://duong-len-dinh-olympia.fandom.com/vi/wiki/Olympia_{y}/Tháng_{m}_Quý_{q}'
                    response = requests.get(url)
                    html = response.content
                    soup = BeautifulSoup(html, 'html.parser')
                    start_table = soup.find_all('table', class_ = 'sectiontable')[0]
                    start_tr_list = start_table.select('tr')
                    for tr in start_tr_list:
                        td_list = tr.select('td')
                        if len(td_list) == 2:
                            index = index + 1
                            question = ''.join(td_list[0].find_all(string=True, recursive=False)).strip()
                            answer = td_list[1].get_text().strip()
                            start_question_list.append({
                                "index": index,
                                "question": question,
                                "answer": answer,
                                "image": "",
                                "audio": "",
                                "video": "",
                                "category": ""
                            })
                    individual_start_df = pd.DataFrame([])
                    common_start_df = pd.DataFrame(start_question_list)

                    index = 0
                    obstacle_question_list = []
                    obstacle_table = soup.find_all('table', class_ = 'sectiontable')[1]
                    obstacle_tr_list = obstacle_table.select('tr')
                    for tr in obstacle_tr_list:
                        td_list = tr.select('td')
                        if len(td_list) == 3:
                            index = index + 1
                            question = ''.join(td_list[1].find_all(string=True, recursive=False)).strip()
                            answer = td_list[2].get_text().strip()
                            audio_url = ""
                            audio_list = td_list[1].select('audio')
                            if len(audio_list) > 0:
                                audio_url = audio_list[0]["src"]
                            obstacle_question_list.append({
                                "index": index,
                                "question": question,
                                "answer": answer,
                                "image": "",
                                "audio": audio_url,
                                "video": ""

                            })
                    last_obstacle_tr = obstacle_tr_list[-1]
                    obstacle_td_list = last_obstacle_tr.select('td')
                    obstacle = obstacle_td_list[0].get_text().strip()
                    obstacle_question_list.append({
                        "index": 6,
                        "question": "",
                        "answer": obstacle,
                        "image": "",
                        "audio": "",
                        "video": "",
                        "category": ""
                    })
                    obstacle_df = pd.DataFrame(obstacle_question_list)

                    index = 0
                    acceleration_question_list = []
                    acceleration_table = soup.find_all('table', class_ = 'sectiontable')[2]
                    acceleration_tr_list = acceleration_table.select('tr')
                    for tr in acceleration_tr_list:
                        td_list = tr.select('td')
                        if len(td_list) == 2:
                            index = index + 1
                            img_url = ""
                            img_list = td_list[0].select('img')
                            if len(img_list) > 0:
                                img_url = img_list[0]["data-src"]
                            video_url = ""
                            video_list = td_list[0].select('video')
                            if len(video_list) > 0:
                                video_url = video_list[0]["src"]
                            question = ""
                            answer = td_list[1].get_text().strip()
                            answer_image = ""
                            img_answer_list = td_list[1].select('img')
                            if len(img_answer_list) > 0:
                                if "data-src" in img_answer_list[0].attrs:
                                    answer_image = img_answer_list[0]["data-src"]
                                else:
                                    answer_image = img_answer_list[0]["src"]
                            acceleration_question_list.append({
                                "index": index,
                                "question": question,
                                "answer": answer,
                                "image": img_url.replace("scale-to-width-down/300", "scale-to-width-down/1000"),
                                "audio": "",
                                "video": video_url,
                                "answerImage": answer_image.replace("scale-to-width-down/300", "scale-to-width-down/1000")

                            })
                    acceleration_df = pd.DataFrame(acceleration_question_list)

                    index = 0
                    finish_question_list = []
                    finish_table = soup.find_all('table', class_ = 'sectiontable')[3]
                    finish_tr_list = finish_table.select('tr')
                    for tr in finish_tr_list:
                        td_list = tr.select('td')
                        if len(td_list) == 2:
                            index = index + 1
                            video_url = ""
                            video_list = td_list[0].select('video')
                            if len(video_list) > 0:
                                video_url = video_list[0]["src"]
                            question = ''.join(td_list[0].find_all(string=True, recursive=False)).strip()
                            answer = td_list[1].get_text().strip()
                            finish_question_list.append({
                                "index": index,
                                "question": question,
                                "answer": answer,
                                "image": "",
                                "audio": "",
                                "video": video_url

                            })
                    finish_df = pd.DataFrame(finish_question_list)

                    # with pd.ExcelWriter(f"Tuần{w}Tháng{m}Quý{q}Năm{y}.xlsx", engine="openpyxl") as writer:
                    with pd.ExcelWriter(f"Tháng{m}Quý{q}Năm{y}.xlsx", engine="openpyxl") as writer:
                        individual_start_df.to_excel(writer, sheet_name="Khởi động riêng", index=False)
                        common_start_df.to_excel(writer, sheet_name="Khởi động chung", index=False)
                        obstacle_df.to_excel(writer, sheet_name="VCNV", index=False)
                        acceleration_df.to_excel(writer, sheet_name="Tăng tốc", index=False)
                        finish_df.to_excel(writer, sheet_name="Về đích", index=False)
                except Exception as e:
                    print(e)
                    