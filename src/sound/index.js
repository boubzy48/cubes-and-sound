import * as Tone from "tone";
import { group1, group2, group3, group4 } from "../3d/objects";
// import { melody } from "./melody";

const cMajorScale = ["C", "D", "E", "F", "G", "A", "B", "C"];

const sampler = new Tone.Sampler({
  urls: {
    A0: "A0.mp3",
    C1: "C1.mp3",
    "D#1": "Ds1.mp3",
    "F#1": "Fs1.mp3",
    A1: "A1.mp3",
    C2: "C2.mp3",
    "D#2": "Ds2.mp3",
    "F#2": "Fs2.mp3",
    A2: "A2.mp3",
    C3: "C3.mp3",
    "D#3": "Ds3.mp3",
    "F#3": "Fs3.mp3",
    A3: "A3.mp3",
    C4: "C4.mp3",
    "D#4": "Ds4.mp3",
    "F#4": "Fs4.mp3",
    A4: "A4.mp3",
    C5: "C5.mp3",
    "D#5": "Ds5.mp3",
    "F#5": "Fs5.mp3",
    A5: "A5.mp3",
    C6: "C6.mp3",
    "D#6": "Ds6.mp3",
    "F#6": "Fs6.mp3",
    A6: "A6.mp3",
    C7: "C7.mp3",
    "D#7": "Ds7.mp3",
    "F#7": "Fs7.mp3",
    A7: "A7.mp3",
    C8: "C8.mp3",
  },
  release: 1,
  baseUrl: "https://tonejs.github.io/audio/salamander/",
}).toDestination();

Tone.getTransport().bpm.value = 60;

const melody = [
  "C5",
  "D5",
  "E5",
  "F5",
  "G5",
  "F5",
  "E5",
  "D5",
  "C5",
  "D5",
  "E5",
  "F5",
  "G5",
  "F5",
  "E5",
  "D5",
  "C5",
  "D5",
  "E5",
  "F5",
  "G5",
  "F5",
  "E5",
  "D5",
  "E5",
  "C5",
  "E5",
  "D5",
  "C5",
  "",
];
const barDuration = Tone.Time("4n") * melody.length - 1;

const sequence = new Tone.Sequence(
  (time, note) => {
    if (note !== "") {
      sampler.triggerAttackRelease(note, "4n", time);

      Tone.getDraw().schedule(() => {
        group1.illuminate(note);
        group2.illuminate(note);
        group3.illuminate(note);
        group4.illuminate(note);
      }, time);
    } else {
      group1.unIlluminate();
      group2.unIlluminate();
      group3.unIlluminate();
      group4.unIlluminate();
    }
  },
  melody,
  "4n",
);

// const part = new Tone.Part((time, value) => {
//   console.log(value);
//   if (value) {
//     const fullNote = value.pitch + value.octave;
//     console.log(fullNote);
//     sampler.triggerAttackRelease(fullNote, value.duration, time);

//     Tone.getDraw().schedule(() => {
//       group1.illuminate(note);
//       group2.illuminate(note);
//     }, time);
//   }
// }, melody);

export const startSound = (audio) =>
  Tone.start().then(() => {
    Tone.loaded().then(() => {
      const transport = Tone.getTransport();

      transport.stop();
      transport.position = 0;

      sequence.start(0);

      Tone.getTransport().scheduleOnce((time) => {
        Tone.getTransport().stop();
        Tone.getTransport().position = 0;
      }, barDuration);

      transport.start();
    });
  });
