import { animate, utils, createAnimatable } from 'https://esm.sh/animejs';

const container = document.querySelector('main');
const goggles = document.querySelector('.goggles');

const leftEye = document.querySelector('#left.eye');
const leftSector = document.querySelector('#left.eye .sector');
const leftSlice = document.querySelector('#left.eye .slice');
const leftLens = document.querySelector('#left.eye .lens');
const leftPupil = document.querySelector('#left.eye .pupil');

const rightEye = document.querySelector('#right.eye');
const rightSector = document.querySelector('#right.eye .sector');
const rightSlice = document.querySelector('#right.eye .slice');
const rightLens = document.querySelector('#right.eye .lens');
const rightPupil = document.querySelector('#right.eye .pupil');

const MAX_DEG = 360;
const MIN_DUR = 300;
const MAX_DUR = 1200;

let leftDeg = utils.random(0, MAX_DEG);
let leftDuration = utils.random(MIN_DUR, MAX_DUR);
animate(leftSector, {
  rotate: () => leftDeg,
  duration: () => leftDuration,
  loop: true,
  onLoop: (self) => {
    leftDeg = utils.random(0, MAX_DEG);
    leftDuration = utils.random(MIN_DUR, MAX_DUR);
    self.refresh();
  },
});

let rightDeg = utils.random(0, MAX_DEG);
let rightDuration = utils.random(MIN_DUR, MAX_DUR);
animate(rightSector, {
  rotate: () => rightDeg,
  duration: () => rightDuration,
  loop: true,
  onLoop: (self) => {
    rightDeg = utils.random(0, MAX_DEG);
    rightDuration = utils.random(MIN_DUR, MAX_DUR);
    self.refresh();
  },
});

let leftSliceDeg = utils.random(0, MAX_DEG);
let leftSliceDuration = utils.random(MIN_DUR, MAX_DUR);
animate(leftSlice, {
  rotate: () => leftSliceDeg,
  duration: () => leftSliceDuration,
  loop: true,
  onLoop: (self) => {
    leftSliceDeg = utils.random(0, MAX_DEG);
    leftSliceDuration = utils.random(MIN_DUR, MAX_DUR);
    self.refresh();
  },
});

let rightSliceDeg = utils.random(0, MAX_DEG);
let rightSliceDuration = utils.random(MIN_DUR, MAX_DUR);
animate(rightSlice, {
  rotate: () => rightSliceDeg,
  duration: () => rightSliceDuration,
  loop: true,
  onLoop: (self) => {
    rightSliceDeg = utils.random(0, MAX_DEG);
    rightSliceDuration = utils.random(MIN_DUR, MAX_DUR);
    self.refresh();
  },
});

const leftPupilAnim = createAnimatable(leftPupil, {
  scale: 300,
  x: 600,
  y: 600,
});
const rightPupilAnim = createAnimatable(rightPupil, {
  scale: 300,
  x: 600,
  y: 600,
});

let bounds = container.getBoundingClientRect();
let midW = Math.floor(bounds.width / 2);
let midH = Math.floor(bounds.height / 2);
let maxDist = Math.sqrt(midW * midW + midH * midH);

function refreshContainerDim() {
  bounds = container.getBoundingClientRect();
  midW = Math.floor(bounds.width / 2);
  midH = Math.floor(bounds.height / 2);
  maxDist = Math.sqrt(midW * midW + midH * midH);
}

function onMousemove(e) {
  const dx = e.clientX - midW;
  const dy = e.clientY - midH;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const scaled = utils.clamp((1 - dist / maxDist) * 4, 1, 4);

  const offsetX = Math.max(-1, Math.min((e.clientX - midW) / midW, 1)) * 42;
  const offsetY = Math.max(-1, Math.min((e.clientY - midH) / midH, 1)) * 42;

  leftPupilAnim.scale(scaled).x(offsetX).y(offsetY);
  rightPupilAnim.scale(scaled).x(offsetX).y(offsetY);
}

window.addEventListener('mousemove', onMousemove);
window.addEventListener('resize', refreshContainerDim);
