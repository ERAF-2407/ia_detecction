FROM python:3.10.12

COPY . .



RUN apt-get update && \
apt-get install -y libgl1-mesa-glx ffmpeg libsm6 libxext6 poppler-utils zbar-tools wait-for-it libenchant-2-2 && \
pip install --upgrade pip && \
pip install -r requirements.txt    



#docker build -t arpia-dashboard:1.0 .
