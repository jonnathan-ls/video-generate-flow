#!/usr/bin/env bash
# Recria o ambiente das ferramentas de visão e áudio (tools/ambientes/ferramentas) e baixa os modelos que não vêm do
# Hugging Face. Separado do .venv (voz e legenda) para um não quebrar o outro: o WhisperX exige torch 2.8.
# Uso: bash tools/visao/instalar.sh   (~4 min de pacotes + ~1 min de modelos, medido em 2026-11-24; ~8 GB)
set -euo pipefail
cd "$(dirname "$0")/../.."
uv venv tools/ambientes/ferramentas --python 3.12 -q
VIRTUAL_ENV=tools/ambientes/ferramentas uv pip install -q --index-strategy unsafe-best-match \
  --extra-index-url https://download.pytorch.org/whl/cu128 \
  "torch==2.8.*" "torchvision==0.23.*" "torchaudio==2.8.*" whisperx demucs "scenedetect[opencv]" opencv-python \
  mediapipe transformers sam2 "git+https://github.com/PramaLLC/BEN2.git" soundfile librosa "onnxruntime-gpu<1.24"
# onnxruntime-gpu 1.24+ pede CUDA 13; o torch cu128 traz as bibliotecas do CUDA 12.
mkdir -p tools/midia/modelos && cd tools/midia/modelos
curl -sLO https://github.com/opencv/opencv_zoo/raw/main/models/face_detection_yunet/face_detection_yunet_2023mar.onnx
for m in pose_landmarker/pose_landmarker_full hand_landmarker/hand_landmarker face_landmarker/face_landmarker; do
  curl -sLO "https://storage.googleapis.com/mediapipe-models/${m%/*}/${m#*/}/float16/latest/${m#*/}.task"
done
echo "ok. Os pesos do Hugging Face (BEN2, Depth Anything V2 Small, SAM 2.1 small, CLAP, ViTPose++, wav2vec2-pt) baixam no 1º uso."
