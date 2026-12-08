"use client";

import { useEffect, useRef, useState } from "react";

type RecorderState = "idle" | "recording" | "ready" | "error";

export default function MicrophonePracticeRecorder() {
  const [state, setState] = useState<RecorderState>("idle");
  const [audioUrl, setAudioUrl] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [message, setMessage] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioUrlRef = useRef("");

  const releaseStream = () => {
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
  };

  const clearTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  useEffect(() => { audioUrlRef.current = audioUrl; }, [audioUrl]);

  useEffect(() => () => {
    clearTimer();
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
    releaseStream();
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
  }, []);

  const startRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setState("error");
      setMessage("เบราว์เซอร์นี้ไม่รองรับการบันทึกเสียง กรุณาใช้ Chrome, Edge หรือ Safari เวอร์ชันล่าสุด");
      return;
    }
    try {
      setMessage("");
      setSeconds(0);
      chunksRef.current = [];
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      setAudioUrl("");
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mimeType = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find(type => MediaRecorder.isTypeSupported(type));
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = event => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (blob.size > 0) {
          setAudioUrl(URL.createObjectURL(blob));
          setState("ready");
          setMessage("บันทึกเสียงเรียบร้อยแล้ว ลองฟังเสียงของคุณและฝึกอีกครั้งได้");
        } else {
          setState("error");
          setMessage("ไม่พบข้อมูลเสียง ลองบันทึกอีกครั้ง");
        }
        releaseStream();
      };
      recorder.onerror = () => {
        setState("error");
        setMessage("เกิดข้อผิดพลาดระหว่างบันทึกเสียง กรุณาลองใหม่");
        releaseStream();
      };
      recorder.start();
      setState("recording");
      setMessage("กำลังบันทึกเสียง · พูดภาษาอังกฤษได้เลย");
      timerRef.current = setInterval(() => setSeconds(value => value + 1), 1000);
    } catch (error) {
      releaseStream();
      setState("error");
      setMessage(error instanceof DOMException && error.name === "NotAllowedError"
        ? "ยังไม่ได้รับอนุญาตให้ใช้ไมโครโฟน กรุณากดอนุญาตใน Browser settings แล้วลองอีกครั้ง"
        : "ไม่สามารถเปิดไมโครโฟนได้ ตรวจสอบการเชื่อมต่อและสิทธิ์การใช้งานไมโครโฟน");
    }
  };

  const stopRecording = () => {
    clearTimer();
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  };

  const resetRecording = () => {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
    clearTimer();
    releaseStream();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl("");
    setSeconds(0);
    setState("idle");
    setMessage("");
  };

  const timeLabel = `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;

  return (
    <section className="mic-practice-card" aria-label="Microphone voice practice">
      <div className="mic-practice-heading">
        <span className="mic-practice-icon" aria-hidden="true">◉</span>
        <div><span className="mic-practice-kicker">SPEAKING PRACTICE</span><h4>Record your answer</h4><p>ฝึกตอบคำถามด้วยเสียงจริง บันทึกแล้วฟังย้อนหลังเพื่อเช็กความชัดเจนและความมั่นใจ</p></div>
      </div>
      <div className="mic-practice-controls">
        <span className={`mic-record-indicator ${state === "recording" ? "is-live" : ""}`}>{state === "recording" ? "RECORDING" : state === "ready" ? "RECORDING SAVED" : "MICROPHONE"}</span>
        <strong className="mic-record-time">{timeLabel}</strong>
        {state === "recording" ? (
          <button type="button" className="mic-record-button is-stop" onClick={stopRecording}><span>■</span> Stop recording</button>
        ) : (
          <button type="button" className="mic-record-button" onClick={startRecording}><span>●</span> {state === "ready" ? "Record again" : "Start recording"}</button>
        )}
        {state === "ready" && <button type="button" className="mic-reset-button" onClick={resetRecording}>Delete recording</button>}
      </div>
      {audioUrl && <div className="mic-audio-preview"><span>YOUR RECORDING</span><audio controls preload="metadata" src={audioUrl}>Your browser does not support audio playback.</audio></div>}
      {message && <p className={`mic-practice-message ${state === "error" ? "is-error" : ""}`} role="status">{message}</p>}
      <small className="mic-privacy-note">เสียงจะถูกเก็บไว้ชั่วคราวในหน้านี้เท่านั้น ไม่ได้อัปโหลดไปยังเซิร์ฟเวอร์ และจะหายเมื่อออกจากหน้านี้หรือรีเฟรช</small>
    </section>
  );
}
