import os
import streamlit as st

server = os.getenv("DB_SERVER") # oppure st.secrets.get("DB_SERVER")
st.write("Server letto:", server) # Controlla che non stampi "None"