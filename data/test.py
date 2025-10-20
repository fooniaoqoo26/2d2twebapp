import requests
from bs4 import BeautifulSoup
import json
import os
import pandas as pd

list_question = []
y = 22
w = 1
m = 1
q = 1
url = f'https://duong-len-dinh-olympia.fandom.com/vi/wiki/Olympia_{y}/Tuần_{w}_Tháng_{m}_Quý_{q}'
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
    if len(td_list) == 3:
        question = td_list[1].get_text().strip()
        answer = td_list[2].get_text().strip()
        list_question.append({
            "question": question,
            "answer": answer
        })
        print(question)
