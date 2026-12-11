# Dub_with_LipSync — Stage-by-Stage Architecture & Workflow

`Dub_with_LipSync` runs the full **`Dubbing/00_Auto_Pip`** dubbing stages followed by **`LipSync_Babin`** neural lip-synchronization and face restoration inside one unified FastAPI studio (`app.py`) and CLI runner (`run_dub_lipsync.py`).

---

## 1. Stage-by-Stage Architecture Diagram

```mermaid
flowchart TD
    IN["Input Video<br/>(MP4)"] --> S1["Stage 1:<br/>MP4 to MP3"]
    S1 --> S2["Stage 2:<br/>MP3 to Text"]
    S2 --> S3["Stage 3:<br/>Text to Keyword"]
    S3 --> S4["Stage 4:<br/>Keyword to<br/>Sentence"]
    S4 --> S5["Stage 5:<br/>Translation<br/>& SOV"]
    S5 --> S6["Stage 6:<br/>Voice Synthesis<br/>(XTTS v2)"]
    S6 --> S7["Stage 7:<br/>Wav2Lip<br/>Lip-Sync"]
    IN --> S7
    S7 --> S8["Stage 8:<br/>GFPGAN &<br/>Sub-Nasal Blend"]
    IN --> S8
    S6 --> S8
    S8 --> OUT["Final Output<br/>Video (MP4)"]
```

---

## 2. What Happens in Each Individual Stage (In Simple Terms)

1. **Stage 1 — MP4 to MP3 (`01_MP4_to_MP3`)**
   - Extracts the audio track from the uploaded `.mp4` video and measures the speaker's baseline vocal pitch ($F_0$).

2. **Stage 2 — MP3 to Text (`02_MP3_to_Text`)**
   - Runs **Whisper ASR + Silero VAD** to transcribe the spoken English audio into timestamped text segments.

3. **Stage 3 — Text to Keyword (`03_Text_to_Keyword`)**
   - Uses **RAKE (Rapid Automatic Keyword Extraction)** to pull out the most important words and phrases from each segment.

4. **Stage 4 — Keyword to Sentence (`04_Keyword_to_Sentence_Construction`)**
   - Uses **Flan-T5** to reconstruct clean, well-formed sentences ready for translation.

5. **Stage 5 — Translation & SOV Reformation (`05a` & `05b`)**
   - Translates the English text into the target language (**Hindi**) and restructures it from English **SVO** (Subject–Verb–Object) order into natural **SOV** (Subject–Object–Verb) grammar.

6. **Stage 6 — Voice Extraction & Synthesis (`08_Voice_extraction` & `06_Converted_Text_to_MP3`)**
   - Extracts the original speaker's voice profile and synthesizes the translated Hindi dialogue using **XTTS v2** with duration alignment and timbre EQ, producing **`dubbed_audio.wav`**.

7. **Stage 7 — Neural Lip-Sync (`Wav2LipEngine`)**
   - Takes the original video and **`dubbed_audio.wav`**, and runs **Wav2Lip GAN** to generate new mouth movements that match the Hindi speech syllables (`wav2lip_raw.mp4`).

8. **Stage 8 — GFPGAN Restoration & Final Output (`FaceEnhancer` + `SelectiveCompositor`)**
   - Sharpens the synthesized mouth and teeth using **GFPGAN**.
   - Uses **MediaPipe 468 FaceMesh** to blend **only the lower mouth area (below the nose)** back onto the original video frame, keeping eyes, hair, and background 100% untouched.
   - Muxes **`dubbed_audio.wav`** with the composited video, cleans up temporary files, and saves the final `.mp4` into `outputs/`.
