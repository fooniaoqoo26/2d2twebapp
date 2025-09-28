import requests
from bs4 import BeautifulSoup
import json
import os
import pandas as pd

list_question = []
for y in range(11, 25):
    for q in range(1, 5):
        for m in range(1, 4):
            for w in range(1, 4):
                url = f'https://duong-len-dinh-olympia.fandom.com/vi/wiki/Olympia_{y}/Tuần_{w}_Tháng_{m}_Quý_{q}'
                response = requests.get(url)
                html = response.content
                soup = BeautifulSoup(html, 'html.parser')
                table = soup.find_all('table', class_ = 'sectiontable')[0]
                tr_list = table.select('tr')
                questions_object = {}
                answers_object = {}
                i = 1
                for tr in tr_list:
                    td_list = tr.select('td')
                    if len(td_list) == 2:
                        question = td_list[0].get_text().strip()
                        answer = td_list[1].get_text().strip()
                        list_question.append({
                            "question": question,
                            "answer": answer
                        })

df = pd.DataFrame(list_question)
df.to_excel("Câu_hỏi_khởi_động_tuần.xlsx", index=False, engine="openpyxl")

list_question = []
for y in range(11, 25):
    for q in range(1, 5):
        for m in range(1, 4):
            url = f'https://duong-len-dinh-olympia.fandom.com/vi/wiki/Olympia_{y}/Tháng_{m}_Quý_{q}'
            response = requests.get(url)
            html = response.content
            soup = BeautifulSoup(html, 'html.parser')
            table = soup.find_all('table', class_ = 'sectiontable')[0]
            tr_list = table.select('tr')
            questions_object = {}
            answers_object = {}
            i = 1
            for tr in tr_list:
                td_list = tr.select('td')
                if len(td_list) == 2:
                    question = td_list[0].get_text().strip()
                    answer = td_list[1].get_text().strip()
                    list_question.append({
                        "question": question,
                        "answer": answer
                    })
df = pd.DataFrame(list_question)
df.to_excel("Câu_hỏi_khởi_động_tháng.xlsx", index=False, engine="openpyxl")

list_question = []
for y in range(11, 25):
    for q in range(1, 5):
        url = f'https://duong-len-dinh-olympia.fandom.com/vi/wiki/Olympia_{y}/Quý_{q}'
        response = requests.get(url)
        html = response.content
        soup = BeautifulSoup(html, 'html.parser')
        table = soup.find_all('table', class_ = 'sectiontable')[0]
        tr_list = table.select('tr')
        questions_object = {}
        answers_object = {}
        i = 1
        for tr in tr_list:
            td_list = tr.select('td')
            if len(td_list) == 2:
                question = td_list[0].get_text().strip()
                answer = td_list[1].get_text().strip()
                list_question.append({
                    "question": question,
                    "answer": answer
                })
df = pd.DataFrame(list_question)
df.to_excel("Câu_hỏi_khởi_động_quý.xlsx", index=False, engine="openpyxl")

list_question = []
for y in range(10, 25):
    url = f'https://duong-len-dinh-olympia.fandom.com/vi/wiki/Olympia_{y}/Chung_kết'
    response = requests.get(url)
    html = response.content
    soup = BeautifulSoup(html, 'html.parser')
    table = soup.find_all('table', class_ = 'sectiontable')[1]
    tr_list = table.select('tr')
    questions_object = {}
    answers_object = {}
    i = 1
    for tr in tr_list:
        td_list = tr.select('td')
        if len(td_list) == 2:
            question = td_list[0].get_text().strip()
            answer = td_list[1].get_text().strip()
            list_question.append({
                "question": question,
                "answer": answer
            })
df = pd.DataFrame(list_question)
df.to_excel("Câu_hỏi_khởi_động_chung_kết.xlsx", index=False, engine="openpyxl")