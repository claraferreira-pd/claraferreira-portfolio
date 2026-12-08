/* Design Confidence Checker — live prototype on the Aurora 4.0 Request page (designer view). */
(function () {
  var h = React.createElement, A = window.Aurora, useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;

  /* Icons from the Aurora icon set (24px grid, 2px stroke), drawn with currentColor. */
  var P = {
    "chevron-up": "M 18,15 L 12,9 L 6,15",
    "chevron-left": "M 15,18 L 9,12 L 15,6",
    "chevron-right": "M 9,18 L 15,12 L 9,6",
    "x-close": "M 18,6 L 6,18 M 6,6 L 18,18",
    "edit-05": "M 11,4 L 6.8,4 C 5.12,4 4.28,4 3.638,4.327 C 3.074,4.615 2.615,5.074 2.327,5.638 C 2,6.28 2,7.12 2,8.8 L 2,17.2 C 2,18.88 2,19.72 2.327,20.362 C 2.615,20.926 3.074,21.385 3.638,21.673 C 4.28,22 5.12,22 6.8,22 L 15.2,22 C 16.88,22 17.72,22 18.362,21.673 C 18.926,21.385 19.385,20.926 19.673,20.362 C 20,19.72 20,18.88 20,17.2 L 20,13 M 8,16 L 9.675,16 C 10.164,16 10.408,16 10.638,15.945 C 10.843,15.896 11.038,15.815 11.217,15.705 C 11.418,15.582 11.591,15.409 11.937,15.063 L 21.5,5.5 C 22.328,4.672 22.328,3.328 21.5,2.5 C 20.672,1.672 19.328,1.672 18.5,2.5 L 8.937,12.063 C 8.591,12.409 8.418,12.582 8.295,12.783 C 8.185,12.962 8.104,13.157 8.055,13.362 C 8,13.592 8,13.836 8,14.325 L 8,16 Z",
    "folder": "M 13,7 L 11.884,4.769 C 11.563,4.127 11.403,3.806 11.163,3.571 C 10.952,3.364 10.696,3.206 10.416,3.109 C 10.099,3 9.74,3 9.022,3 L 5.2,3 C 4.08,3 3.52,3 3.092,3.218 C 2.716,3.41 2.41,3.716 2.218,4.092 C 2,4.52 2,5.08 2,6.2 L 2,7 M 2,7 L 17.2,7 C 18.88,7 19.72,7 20.362,7.327 C 20.926,7.615 21.385,8.074 21.673,8.638 C 22,9.28 22,10.12 22,11.8 L 22,16.2 C 22,17.88 22,18.72 21.673,19.362 C 21.385,19.926 20.926,20.385 20.362,20.673 C 19.72,21 18.88,21 17.2,21 L 6.8,21 C 5.12,21 4.28,21 3.638,20.673 C 3.074,20.385 2.615,19.926 2.327,19.362 C 2,18.72 2,17.88 2,16.2 L 2,7 Z",
    "image-plus": "M 12.5,3 L 7.8,3 C 6.12,3 5.28,3 4.638,3.327 C 4.074,3.615 3.615,4.074 3.327,4.638 C 3,5.28 3,6.12 3,7.8 L 3,16.2 C 3,17.88 3,18.72 3.327,19.362 C 3.615,19.926 4.074,20.385 4.638,20.673 C 5.28,21 6.12,21 7.8,21 L 17,21 C 17.93,21 18.395,21 18.776,20.898 C 19.812,20.62 20.62,19.812 20.898,18.776 C 21,18.395 21,17.93 21,17 M 19,8 L 19,2 M 16,5 L 22,5 M 10.5,8.5 C 10.5,9.605 9.605,10.5 8.5,10.5 C 7.395,10.5 6.5,9.605 6.5,8.5 C 6.5,7.395 7.395,6.5 8.5,6.5 C 9.605,6.5 10.5,7.395 10.5,8.5 Z M 14.99,11.918 L 6.531,19.608 C 6.055,20.041 5.817,20.257 5.796,20.444 C 5.778,20.607 5.84,20.768 5.963,20.876 C 6.105,21 6.426,21 7.069,21 L 16.456,21 C 17.895,21 18.615,21 19.18,20.758 C 19.889,20.455 20.455,19.889 20.758,19.18 C 21,18.615 21,17.895 21,16.456 C 21,15.972 21,15.73 20.947,15.504 C 20.881,15.221 20.753,14.955 20.573,14.726 C 20.43,14.544 20.241,14.393 19.863,14.09 L 17.066,11.853 C 16.687,11.55 16.498,11.399 16.29,11.345 C 16.106,11.298 15.913,11.304 15.733,11.363 C 15.528,11.429 15.349,11.592 14.99,11.918 Z",
    "upload-01": "M 21,15 L 21,16.2 C 21,17.88 21,18.72 20.673,19.36 C 20.385,19.93 19.926,20.39 19.362,20.67 C 18.72,21 17.88,21 16.2,21 L 7.8,21 C 6.12,21 5.28,21 4.638,20.67 C 4.074,20.39 3.615,19.93 3.327,19.36 C 3,18.72 3,17.88 3,16.2 L 3,15 M 7,8 L 12,3 L 17,8 M 12,3 L 12,15",
    "upload-cloud-02": "M 16,16 L 12,12 L 8,16 M 12,12 L 12,21 M 20,16.74 C 21.222,15.73 22,14.21 22,12.5 C 22,9.46 19.538,7 16.5,7 C 16.281,7 16.077,6.89 15.966,6.7 C 14.662,4.48 12.254,3 9.5,3 C 5.358,3 2,6.36 2,10.5 C 2,12.57 2.835,14.44 4.187,15.79",
    "refresh-cw-05": "M 20.453,12.893 C 20.175,15.503 18.696,17.949 16.249,19.361 C 12.184,21.709 6.985,20.316 4.638,16.25 L 4.388,15.817 M 3.546,11.107 C 3.824,8.497 5.303,6.051 7.75,4.639 C 11.815,2.291 17.014,3.684 19.361,7.75 L 19.611,8.183 M 3.493,18.066 L 4.225,15.334 L 6.957,16.066 M 17.042,7.934 L 19.774,8.666 L 20.506,5.934",
    "send-01": "M 10.5,13.5 L 21,3 M 10.627,13.828 L 13.255,20.586 C 13.487,21.182 13.602,21.479 13.769,21.566 C 13.914,21.642 14.086,21.642 14.231,21.566 C 14.398,21.48 14.514,21.182 14.746,20.587 L 21.336,3.699 C 21.546,3.162 21.651,2.894 21.594,2.722 C 21.544,2.573 21.427,2.456 21.278,2.406 C 21.106,2.349 20.838,2.454 20.3,2.663 L 3.413,9.254 C 2.818,9.486 2.52,9.602 2.433,9.769 C 2.358,9.914 2.358,10.086 2.434,10.23 C 2.52,10.397 2.818,10.513 3.413,10.744 L 10.171,13.373 C 10.292,13.42 10.353,13.443 10.404,13.479 C 10.449,13.512 10.488,13.551 10.52,13.596 C 10.557,13.647 10.58,13.707 10.627,13.828 Z",
    "alert-triangle": "M 11.9998,9 L 11.9998,13 M 11.9998,17 L 12.0098,17 M 10.6151,3.892 L 2.3902,18.098 C 1.934,18.886 1.7059,19.28 1.7396,19.604 C 1.769,19.886 1.9168,20.142 2.1461,20.309 C 2.4091,20.5 2.8643,20.5 3.7749,20.5 L 20.2246,20.5 C 21.1352,20.5 21.5904,20.5 21.8534,20.309 C 22.0827,20.142 22.2305,19.886 22.2599,19.604 C 22.2936,19.28 22.0655,18.886 21.6093,18.098 L 13.3844,3.892 C 12.9299,3.107 12.7026,2.714 12.4061,2.582 C 12.1474,2.467 11.8521,2.467 11.5935,2.582 C 11.2969,2.714 11.0696,3.107 10.6151,3.892 Z",
    "alert-circle": "M 12,8 L 12,12 M 12,16 L 12.01,16 M 22,12 C 22,17.523 17.523,22 12,22 C 6.477,22 2,17.523 2,12 C 2,6.477 6.477,2 12,2 C 17.523,2 22,6.477 22,12 Z",
    "check-circle": "M 7.5,12 L 10.5,15 L 16.5,9 M 22,12 C 22,17.523 17.523,22 12,22 C 6.477,22 2,17.523 2,12 C 2,6.477 6.477,2 12,2 C 17.523,2 22,6.477 22,12 Z",
    "info-circle": "M 12,16 L 12,12 M 12,8 L 12.01,8 M 22,12 C 22,17.523 17.523,22 12,22 C 6.477,22 2,17.523 2,12 C 2,6.477 6.477,2 12,2 C 17.523,2 22,6.477 22,12 Z",
    "trash-01": "M 16,6 L 16,5.2 C 16,4.08 16,3.52 15.782,3.09 C 15.59,2.72 15.284,2.41 14.908,2.22 C 14.48,2 13.92,2 12.8,2 L 11.2,2 C 10.08,2 9.52,2 9.092,2.22 C 8.716,2.41 8.41,2.72 8.218,3.09 C 8,3.52 8,4.08 8,5.2 L 8,6 M 10,11.5 L 10,16.5 M 14,11.5 L 14,16.5 M 3,6 L 21,6 M 19,6 L 19,17.2 C 19,18.88 19,19.72 18.673,20.36 C 18.385,20.93 17.926,21.39 17.362,21.67 C 16.72,22 15.88,22 14.2,22 L 9.8,22 C 8.12,22 7.28,22 6.638,21.67 C 6.074,21.39 5.615,20.93 5.327,20.36 C 5,19.72 5,18.88 5,17.2 L 5,6",
    "clipboard": "M 16,4 C 16.93,4 17.395,4 17.776,4.102 C 18.812,4.38 19.62,5.188 19.898,6.224 C 20,6.605 20,7.07 20,8 L 20,17.2 C 20,18.88 20,19.72 19.673,20.362 C 19.385,20.926 18.926,21.385 18.362,21.673 C 17.72,22 16.88,22 15.2,22 L 8.8,22 C 7.12,22 6.28,22 5.638,21.673 C 5.074,21.385 4.615,20.926 4.327,20.362 C 4,19.72 4,18.88 4,17.2 L 4,8 C 4,7.07 4,6.605 4.102,6.224 C 4.38,5.188 5.188,4.38 6.224,4.102 C 6.605,4 7.07,4 8,4 M 9.6,6 L 14.4,6 C 14.96,6 15.24,6 15.454,5.891 C 15.642,5.795 15.795,5.642 15.891,5.454 C 16,5.24 16,4.96 16,4.4 L 16,3.6 C 16,3.04 16,2.76 15.891,2.546 C 15.795,2.358 15.642,2.205 15.454,2.109 C 15.24,2 14.96,2 14.4,2 L 9.6,2 C 9.04,2 8.76,2 8.546,2.109 C 8.358,2.205 8.205,2.358 8.109,2.546 C 8,2.76 8,3.04 8,3.6 L 8,4.4 C 8,4.96 8,5.24 8.109,5.454 C 8.205,5.642 8.358,5.795 8.546,5.891 C 8.76,6 9.04,6 9.6,6 Z",
    "file-06": "M 14,2.27 L 14,6.4 C 14,6.96 14,7.24 14.109,7.454 C 14.2049,7.642 14.3578,7.795 14.546,7.891 C 14.7599,8 15.0399,8 15.6,8 L 19.7305,8 M 16,13 L 8,13 M 16,17 L 8,17 M 10,9 L 8,9 M 14,2 L 8.8,2 C 7.1198,2 6.2798,2 5.638,2.327 C 5.0735,2.615 4.6146,3.074 4.327,3.638 C 4,4.28 4,5.12 4,6.8 L 4,17.2 C 4,18.88 4,19.72 4.327,20.362 C 4.6146,20.926 5.0735,21.385 5.638,21.673 C 6.2798,22 7.1198,22 8.8,22 L 15.2,22 C 16.8802,22 17.7202,22 18.362,21.673 C 18.9265,21.385 19.3854,20.926 19.673,20.362 C 20,19.72 20,18.88 20,17.2 L 20,8 L 14,2 Z",
    "tool-02": "M 6,6 L 10.5,10.5 M 6,6 L 3,6 L 2,3 L 3,2 L 6,3 L 6,6 Z M 19.259,2.74 L 16.631,5.37 C 16.235,5.76 16.037,5.96 15.963,6.19 C 15.898,6.39 15.898,6.61 15.963,6.81 C 16.037,7.04 16.235,7.24 16.631,7.63 L 16.869,7.87 C 17.265,8.26 17.463,8.46 17.691,8.54 C 17.892,8.6 18.108,8.6 18.309,8.54 C 18.537,8.46 18.735,8.26 19.131,7.87 L 21.589,5.41 C 21.854,6.05 22,6.76 22,7.5 C 22,10.54 19.538,13 16.5,13 C 16.134,13 15.776,12.96 15.43,12.9 C 14.944,12.8 14.701,12.75 14.553,12.77 C 14.397,12.78 14.319,12.81 14.181,12.88 C 14.05,12.95 13.919,13.08 13.657,13.34 L 6.5,20.5 C 5.672,21.33 4.328,21.33 3.5,20.5 C 2.672,19.67 2.672,18.33 3.5,17.5 L 10.657,10.34 C 10.919,10.08 11.05,9.95 11.12,9.82 C 11.194,9.68 11.218,9.6 11.233,9.45 C 11.248,9.3 11.2,9.06 11.104,8.57 C 11.036,8.22 11,7.87 11,7.5 C 11,4.46 13.462,2 16.5,2 C 17.506,2 18.448,2.27 19.259,2.74 Z M 12,15 L 17.5,20.5 C 18.328,21.33 19.672,21.33 20.5,20.5 C 21.328,19.67 21.328,18.33 20.5,17.5 L 15.975,12.98 C 15.655,12.94 15.343,12.89 15.041,12.8 C 14.652,12.7 14.225,12.78 13.94,13.06 L 12,15 Z",
    "layers-three-01": "M 2,12 L 11.642,16.821 C 11.773,16.887 11.839,16.92 11.908,16.932 C 11.969,16.944 12.031,16.944 12.092,16.932 C 12.161,16.92 12.227,16.887 12.358,16.821 L 22,12 M 2,17 L 11.642,21.821 C 11.773,21.887 11.839,21.92 11.908,21.932 C 11.969,21.944 12.031,21.944 12.092,21.932 C 12.161,21.92 12.227,21.887 12.358,21.821 L 22,17 M 2,7 L 11.642,2.179 C 11.773,2.113 11.839,2.081 11.908,2.068 C 11.969,2.056 12.031,2.056 12.092,2.068 C 12.161,2.081 12.227,2.113 12.358,2.179 L 22,7 L 12.358,11.821 C 12.227,11.887 12.161,11.92 12.092,11.932 C 12.031,11.944 11.969,11.944 11.908,11.932 C 11.839,11.92 11.773,11.887 11.642,11.821 L 2,7 Z",
    "lightbulb-02": "M 10,17.659 L 10,20 C 10,21.105 10.895,22 12,22 C 13.105,22 14,21.105 14,20 L 14,17.659 M 12,2 L 12,3 M 3,12 L 2,12 M 5.5,5.5 L 4.9,4.9 M 18.5,5.5 L 19.1,4.9 M 22,12 L 21,12 M 18,12 C 18,15.314 15.314,18 12,18 C 8.686,18 6,15.314 6,12 C 6,8.686 8.686,6 12,6 C 15.314,6 18,8.686 18,12 Z",
    "tag-01": "M 8,8 L 8.01,8 M 2,5.2 L 2,9.675 C 2,10.164 2,10.408 2.055,10.638 C 2.104,10.843 2.185,11.038 2.295,11.217 C 2.418,11.418 2.591,11.591 2.937,11.937 L 10.606,19.606 C 11.794,20.794 12.388,21.388 13.073,21.611 C 13.675,21.806 14.325,21.806 14.927,21.611 C 15.612,21.388 16.206,20.794 17.394,19.606 L 19.606,17.394 C 20.794,16.206 21.388,15.612 21.611,14.927 C 21.806,14.325 21.806,13.675 21.611,13.073 C 21.388,12.388 20.794,11.794 19.606,10.606 L 11.937,2.937 C 11.591,2.591 11.418,2.418 11.217,2.295 C 11.038,2.185 10.843,2.104 10.638,2.055 C 10.408,2 10.164,2 9.675,2 L 5.2,2 C 4.08,2 3.52,2 3.092,2.218 C 2.716,2.41 2.41,2.716 2.218,3.092 C 2,3.52 2,4.08 2,5.2 Z M 8.5,8 C 8.5,8.276 8.276,8.5 8,8.5 C 7.724,8.5 7.5,8.276 7.5,8 C 7.5,7.724 7.724,7.5 8,7.5 C 8.276,7.5 8.5,7.724 8.5,8 Z",
    "users-01": "M 22,22 L 22,20 C 22,18.136 20.725,16.57 19,16.126 M 15.5,4.291 C 16.966,4.884 18,6.321 18,8 C 18,9.679 16.966,11.116 15.5,11.709 M 17,22 C 17,20.136 17,19.204 16.696,18.469 C 16.29,17.489 15.511,16.71 14.531,16.304 C 13.796,16 12.864,16 11,16 L 8,16 C 6.136,16 5.204,16 4.469,16.304 C 3.489,16.71 2.71,17.489 2.304,18.469 C 2,19.204 2,20.136 2,22 M 13.5,8 C 13.5,10.209 11.709,12 9.5,12 C 7.291,12 5.5,10.209 5.5,8 C 5.5,5.791 7.291,4 9.5,4 C 11.709,4 13.5,5.791 13.5,8 Z",
    "plus": "M 12,5 L 12,12 M 12,12 L 12,19 M 12,12 L 5,12 M 12,12 L 19,12",
    "dots-drag": "M 10,12 C 10,12.55 9.5523,13 9,13 C 8.4477,13 8,12.55 8,12 C 8,11.45 8.4477,11 9,11 C 9.5523,11 10,11.45 10,12 Z M 10,5 C 10,5.55 9.5523,6 9,6 C 8.4477,6 8,5.55 8,5 C 8,4.45 8.4477,4 9,4 C 9.5523,4 10,4.45 10,5 Z M 10,19 C 10,19.55 9.5523,20 9,20 C 8.4477,20 8,19.55 8,19 C 8,18.45 8.4477,18 9,18 C 9.5523,18 10,18.45 10,19 Z M 17,12 C 17,12.55 16.5523,13 16,13 C 15.4477,13 15,12.55 15,12 C 15,11.45 15.4477,11 16,11 C 16.5523,11 17,11.45 17,12 Z M 17,5 C 17,5.55 16.5523,6 16,6 C 15.4477,6 15,5.55 15,5 C 15,4.45 15.4477,4 16,4 C 16.5523,4 17,4.45 17,5 Z M 17,19 C 17,19.55 16.5523,20 16,20 C 15.4477,20 15,19.55 15,19 C 15,18.45 15.4477,18 16,18 C 16.5523,18 17,18.45 17,19 Z",
    "check": "M 20,6 L 9,17 L 4,12",
    "paperclip": "M 21.153,10.899 L 12.137,19.915 C 10.087,21.965 6.763,21.965 4.713,19.915 C 2.662,17.865 2.662,14.541 4.713,12.49 L 13.728,3.475 C 15.095,2.108 17.311,2.108 18.678,3.475 C 20.045,4.842 20.045,7.058 18.678,8.425 L 10.016,17.087 C 9.332,17.771 8.224,17.771 7.541,17.087 C 6.857,16.404 6.857,15.296 7.541,14.612 L 15.142,7.011"
  };
  function I(name) {
    return h("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" },
      h("path", { d: P[name], stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }));
  }
  var b = function (t) { return h("strong", null, t); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  /* ---------- Request content (Fall collection ads) ---------- */
  var BRIEF = "We need a set of 3 social media ads to promote our new Fall Collection launch. Deliverables should be provided in the following sizes:\n\n• Instagram Feed (1080×1080)\n• Instagram Story (1080×1920)\n\nTotal: 3 ad concepts x 2 sizes each = 6 deliverables.\n\nAd 1 – Lifestyle Highlight\n• Image: Use the photo of the model wearing the brown leather jacket (\"FallJacket_01.jpg\").\n• Style: Warm tones, cozy fall vibe, light overlay texture.\n• Text:\n   – Header: \"Fall Into Style\"\n   – Subtext: \"Discover our new Fall Collection.\"\n   – CTA: \"Shop Now\"\n\nAd 2 – Product Focus\n• Image: Use the product flat lay (\"FallBoots_Flatlay.png\").\n• Style: Clean, minimal background, emphasize product details.\n• Text:\n   – Header: \"Your Perfect Fall Boots\"\n   – Subtext: \"Crafted for comfort and style.\"\n   – CTA: \"See the Collection\"\n\nAd 3 – Promo / Offer\n• Image: Use the group shot of models outdoors (\"FallGroup_Outdoor.jpg\").\n• Style: Vibrant, energetic, capture the excitement of the season.\n• Text:\n   – Header: \"Fall Collection Launch!\"\n   – Subtext: \"20% OFF this week only.\"\n   – CTA: \"Shop the Sale\"";
  var DEFAULT_MESSAGE = "Hello @Lucy P,\n\nI hope this message finds you well! Here are the designs for your review based on the brief. I look forward to hearing your thoughts and any feedback you may have. Thanks!\n\nBest regards,\nJason";

  var LUCY = { name: "Lucy P", initials: "LP" }, ANNIE = { name: "Annie C", initials: "AC" }, JASON = { name: "Jason G", initials: "JG" };
  var STATUS = A.RequestStatusBadge.statuses.map(function (x) { return Object.assign({}, x, { render: function (size, extra) { return h(A.RequestStatusBadge, Object.assign({ status: x.value, size: size }, extra)); } }); });
  var COMPLEXITY = A.ComplexityBadge.levels.map(function (x) { return Object.assign({}, x, { render: function (size, extra) { return h(A.ComplexityBadge, Object.assign({ complexity: x.value, size: size }, extra)); } }); });
  function labelOf(list, v) { var o = list.filter(function (x) { return x.value === v; })[0]; return o ? o.label : v; }

  /* ---------- The checker's demo data ----------
     Scores follow PRD 1.2's matrix: copy compliance 30, spelling & grammar 20, brand colors 15, brand type 15,
     size 10, file type 10. 90% or more is Auto-checked; anything lower waits in Pending review. */
  var AUTO = 90;
  var PASS = {
    copy: { key: "copy", title: "Copy, spelling & grammar", state: "pass", text: "No spelling or typographical errors detected." },
    brand: { key: "brand", title: "Brand guidelines adherence", state: "pass", text: "All colors, typography, and assets adhere to the established brand profile." },
    type: { key: "type", title: "File type & format", state: "pass", text: "File type and format match the brief specifications." },
    size11: { key: "size", title: "Size & dimensions", state: "pass", text: "File dimensions (1080×1080) match the requested specifications." },
    size916: { key: "size", title: "Size & dimensions", state: "pass", text: "File dimensions (1080×1920) match the requested specifications." }
  };
  var SAMPLES = [
    { orig: "1-1080x1080.jpg", name: "1-1080×1080 - AccountName.jpg", fixed: "1-1080×1080 - AccountName.png", src: "img/ad1.jpg", score: 78, checks: [
      { key: "brand", title: "Brand guidelines adherence", state: "error", text: "Primary CTA button uses an unapproved hex code (#FF5733 instead of brand orange)." },
      { key: "type", title: "File type & format", state: "warning", text: "This file was delivered as JPG, but the brief specifies PNG. Check the file type field in the request details and re-export if needed." },
      PASS.copy, PASS.size11] },
    { orig: "2-1080x1080.png", name: "2-1080×1080 - AccountName.png", src: "img/ad2.jpg", score: 88, checks: [
      { key: "size", title: "Size & dimensions", state: "warning", text: "Asset size is slightly larger than the recommended web standard (3.2MB)." },
      PASS.copy, PASS.brand, PASS.type] },
    { orig: "3-1080x1080.png", name: "3-1080×1080 - AccountName.png", src: "img/ad3.jpg", score: 50, checks: [
      { key: "copy", title: "Copy, spelling & grammar", state: "error", text: "2 critical typographical errors detected in the main headline." },
      { key: "brand", title: "Brand guidelines adherence", state: "error", text: "Incorrect logo variant used. Background color violates brand guidelines." },
      PASS.size11, PASS.type] },
    { orig: "4-1080x1920.png", name: "4-1080×1920 - AccountName.png", src: "img/ad4.jpg", score: 100, checks: [PASS.copy, PASS.size916, PASS.brand, PASS.type] }
  ];
  /* Files already in My Files: picking one in the uploader replaces it and archives the old one. */
  var EXISTING = ["1-1080×1080 - v1 - JG.png", "2-1080×1080 - v1 - JG.png", "3-1080×1080 - v1 - JG.png"];
  var IMAGE_RE = /\.(jpe?g|png|webp)$/i;
  var seq = 0;
  function newId() { seq += 1; return "f" + seq + "-" + Date.now(); }
  function fromSample(s) { return { id: newId(), orig: s.orig, name: s.name, target: s.name, src: s.src, sample: s, upload: 0, analysis: "idle", score: null, checks: [], overridden: false }; }
  function fromFile(f) {
    return { id: newId(), orig: f.name, name: f.name, target: f.name, src: URL.createObjectURL(f), sample: { score: 100, checks: [PASS.copy, { key: "size", title: "Size & dimensions", state: "pass", text: "File dimensions match the requested specifications." }, PASS.brand, PASS.type] },
      upload: 0, analysis: "idle", score: null, checks: [], overridden: false };
  }
  function band(s) { return s >= 85 ? "good" : s >= 60 ? "mid" : "low"; }
  function tagOf(f) {
    if (f.analysis === "loading" || f.analysis === "idle") return { color: "gray", label: "Loading..." };
    if (f.analysis === "error") return { color: "error", label: "Error" };
    if (f.overridden) return { color: "blue-light", label: "Overridden" };
    if (f.score >= AUTO) return { color: "success", label: "Auto-checked" };
    return { color: "warning", label: "Pending review" };
  }
  function reviewed(f) { return f.analysis === "done" && (f.overridden || f.score >= AUTO); }
  var ORDER = { error: 0, warning: 1, pass: 2 };
  function sorted(checks) { return checks.slice().sort(function (x, y) { return ORDER[x.state] - ORDER[y.state]; }); }

  /* ---------- Shared pieces ---------- */
  function Section(p) {
    var bodyId = "sec-" + p.id;
    return h("section", { className: "card" + (p.open ? "" : " is-closed"), "aria-labelledby": bodyId + "-t" },
      h("div", { className: "card__head", onClick: function (e) { if (!e.target.closest("button, a")) p.onToggle(); } },
        h("span", { className: "ficon ficon--solid ficon--" + p.id }, I(p.icon)),
        h("div", { className: "card__titles" + (p.aside ? " card__titles--aside" : "") }, h("h2", { className: "card__title", id: bodyId + "-t" }, p.title),
          p.aside ? h("span", { className: "card__aside" }, p.aside) : null),
        h("span", { className: "card__chev" },
          h(A.Button, { hierarchy: "tertiary", size: "sm", iconOnly: I("chevron-up"), "aria-label": (p.open ? "Collapse " : "Expand ") + p.title, "aria-expanded": p.open, "aria-controls": bodyId, onClick: p.onToggle }))),
      p.open ? h("div", { className: "card__body", id: bodyId }, p.children) : null);
  }

  /* Drop zone with the Aurora FileUpload look. Click adds the demo files (a prototype shortcut); drag and drop takes real files. */
  function Drop(p) {
    var d = useState(false), drag = d[0], setDrag = d[1];
    return h("div", { className: "aurora-file-upload" + (drag ? " is-active" : ""), role: "button", tabIndex: 0, "aria-label": "Click to upload or drag and drop",
        onClick: p.onPick, onKeyDown: function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); p.onPick(); } },
        onDragEnter: function (e) { e.preventDefault(); setDrag(true); }, onDragOver: function (e) { e.preventDefault(); },
        onDragLeave: function () { setDrag(false); },
        onDrop: function (e) { e.preventDefault(); setDrag(false); var fs = Array.prototype.slice.call((e.dataTransfer && e.dataTransfer.files) || []); if (fs.length) p.onFiles(fs); } },
      h("span", { className: "aurora-file-upload__icon", "aria-hidden": true }, I("upload-cloud-02")),
      h("span", { className: "aurora-file-upload__text" },
        h("span", { className: "aurora-file-upload__action" }, h("span", { className: "aurora-file-upload__link" }, "Click to upload"), " or drag and drop"),
        p.hint ? h("span", { className: "aurora-file-upload__hint" }, p.hint) : null));
  }

  function Dialog(p) {
    var ref = useRef(null);
    useEffect(function () {
      var prev = document.activeElement, el = ref.current; if (el) el.focus({ preventScroll: true });
      var body = document.body, ov = body.style.overflow; body.style.overflow = "hidden";
      return function () { body.style.overflow = ov; if (prev && prev.focus) prev.focus({ preventScroll: true }); };
    }, []);
    function onKey(e) { if (e.key === "Escape" && !document.querySelector(".aurora-modal-overlay")) { e.stopPropagation(); p.onClose(); } }
    return h("div", { className: "dcc-overlay" },
      h("div", { ref: ref, className: "dcc" + (p.variant ? " dcc--" + p.variant : ""), role: "dialog", "aria-modal": true, "aria-labelledby": "dcc-title", tabIndex: -1, onKeyDown: onKey },
        h("header", { className: "dcc__head" },
          p.icon ? h("span", { className: "dcc__icon" }, I(p.icon)) : null,
          h("div", null, h("h2", { className: "dcc__title", id: "dcc-title" }, p.title), h("p", { className: "dcc__desc" }, p.description))),
        h("span", { className: "dcc__close" }, h(A.Button, { hierarchy: "tertiary", size: "md", iconOnly: I("x-close"), "aria-label": "Close", onClick: p.onClose })),
        p.children,
        h("footer", { className: "dcc__foot" }, p.footer)));
  }

  /* ---------- Step 1: upload designs ---------- */
  function UploadStep(p) {
    var files = p.files;
    function setName(id, v) { p.setFiles(files.map(function (f) { return f.id === id ? Object.assign({}, f, { target: v }) : f; })); }
    var busy = files.some(function (f) { return f.upload < 100; });
    var list = h("div", { className: "up__list" },
      h("div", { className: "up__listhead" },
        h("h3", { className: "up__h" }, "List of uploaded files"),
        files.length ? h(A.Button, { hierarchy: "link", size: "sm", destructive: true, onClick: function () { p.setFiles([]); } }, "Delete all") : null),
      p.error ? h(A.Alert, { color: "error", title: "Invalid file type detected", onClose: p.clearError },
        "Source files are not allowed here. ", b("Please upload JPEG, PNG or WebP images only.")) : null,
      !files.length && !p.error ? h("p", { className: "up__empty" }, "No files uploaded yet") : null,
      files.map(function (f) {
        var replacing = EXISTING.indexOf(f.target) >= 0;
        return h("div", { key: f.id, className: "up__row" },
          h(A.FileTypeIcon, { name: f.name }),
          f.upload < 100
            ? h("div", { className: "up__progress" }, h("span", { className: "up__progress-name" }, f.orig), h(A.ProgressBar, { value: f.upload, "aria-label": "Uploading " + f.orig }))
            : h("div", { className: "up__field" },
                h("span", { className: "up__orig" }, f.orig, replacing ? h("span", { className: "up__replacing" }, "Replaces a file in My Files") : null),
                h(A.Select, { "aria-label": "File name for " + f.orig, value: f.target, onChange: function (v) { setName(f.id, v); },
                  options: [{ value: f.name, label: f.name, supportingText: "New file" }].concat(EXISTING.map(function (n) { return { value: n, label: n, supportingText: "Replace existing" }; })) })),
          h(A.Button, { hierarchy: "tertiary", size: "md", destructive: true, iconOnly: I("trash-01"), "aria-label": "Delete " + f.orig, onClick: function () { p.setFiles(files.filter(function (x) { return x.id !== f.id; })); } }));
      }));
    return h(Dialog, { variant: "upload", icon: "upload-01", title: "Design confidence checker", description: "Evaluate your files before delivering to the customer. Upload only JPEG, PNG or WebP images for evaluation.", onClose: p.onClose,
        footer: [h(A.Button, { key: "b", hierarchy: "secondary", size: "lg", onClick: p.onBack }, "Back"),
                 h(A.Button, { key: "c", hierarchy: "primary", size: "lg", disabled: !files.length || busy, onClick: p.onContinue }, "Continue")] },
      h("div", { className: "up" },
        h(Drop, { onPick: p.onPick, onFiles: p.onFiles, hint: ["Upload your design files for client review and approval.", h("strong", { key: "s" }, "Do not upload source files here.")] }),
        list));
  }

  /* ---------- Step 2: the checker ---------- */
  function Meter(p) {
    var known = typeof p.score === "number";
    var cls = known ? "score--" + band(p.score) : "";
    return h("div", { className: "meter" },
      h("div", { className: "meter__track", role: "progressbar", "aria-label": "Confidence score", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": known ? p.score : 0 },
        h("span", { className: "meter__fill " + cls, style: { width: (known ? p.score : 0) + "%" } }),
        h("span", { className: "meter__mark", style: { left: "calc(" + AUTO + "% - 1px)" }, title: AUTO + "% auto-check threshold" })),
      h("span", { className: "meter__value " + cls }, (known ? p.score : 0) + "%"));
  }

  function Tiles(p) {
    var track = useRef(null);
    var e = useState({ l: false, r: false }), edges = e[0], setEdges = e[1];
    function measure() { var t = track.current; if (!t) return; setEdges({ l: t.scrollLeft > 4, r: t.scrollLeft + t.clientWidth < t.scrollWidth - 4 }); }
    useEffect(function () { measure(); var t = track.current; if (!t) return; t.addEventListener("scroll", measure); window.addEventListener("resize", measure); return function () { t.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); }; }, [p.files.length]);
    useEffect(function () { var t = track.current; if (!t) return; var el = t.querySelector(".tile.is-current"); if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", inline: "nearest" }); }, [p.current]);
    function by(dx) { if (track.current) track.current.scrollBy({ left: dx, behavior: "smooth" }); }
    return h("div", { className: "tiles" },
      edges.l ? h("span", { className: "tiles__nav tiles__nav--prev" }, h(A.Button, { hierarchy: "secondary", size: "sm", iconOnly: I("chevron-left"), "aria-label": "Previous files", onClick: function () { by(-250); } })) : null,
      h("div", { className: "tiles__track", ref: track, role: "listbox", "aria-label": "Uploaded files", "aria-orientation": "horizontal" },
        p.canEdit ? h("button", { type: "button", className: "tile tile--edit", "aria-label": "Edit uploaded files", title: "Add, rename or delete files", onClick: p.onEdit }, I("edit-05")) : null,
        p.files.map(function (f) {
          var t = tagOf(f), done = f.analysis === "done";
          return h("button", { key: f.id, type: "button", role: "option", "aria-selected": f.id === p.current, className: "tile" + (f.id === p.current ? " is-current" : ""), onClick: function () { p.onSelect(f.id); } },
            h("img", { className: "tile__thumb", src: f.src, alt: "" }),
            h("span", { className: "tile__text" },
              h(A.Badge, { color: t.color, size: "sm" }, t.label),
              h("span", { className: "tile__name" }, f.name),
              h("span", { className: "tile__score" + (done ? " score--" + band(f.score) : "") }, "Score: " + (done ? f.score + "%" : "--"))));
        })),
      edges.r ? h("span", { className: "tiles__nav tiles__nav--next" }, h(A.Button, { hierarchy: "secondary", size: "sm", iconOnly: I("chevron-right"), "aria-label": "More files", onClick: function () { by(250); } })) : null);
  }

  function CheckerStep(p) {
    var files = p.files, cur = files.filter(function (f) { return f.id === p.current; })[0] || files[0];
    var allDone = files.length && files.every(reviewed);
    var anyLoading = files.some(function (f) { return f.analysis === "loading" || f.analysis === "idle"; });
    var preview;
    if (cur.analysis === "loading" || cur.analysis === "idle") {
      preview = h("div", { className: "preview preview--state" }, h("div", { className: "preview__state" },
        h(A.LoadingIndicator, { size: "md", label: "Running AI confidence checks...", supportingText: "This will take just a moment" })));
    } else if (cur.analysis === "error") {
      preview = h("div", { className: "preview preview--state" }, h("div", { className: "preview__state" },
        h("span", { className: "err-icon" }, I("alert-circle")),
        h("h3", null, "Something went wrong..."),
        h("p", null, "We had some trouble loading this file. Please replace the file or get in touch for support."),
        h(A.Button, { hierarchy: "primary", size: "lg", iconLeading: I("refresh-cw-05"), onClick: function () { p.onReplace(cur.id); } }, "Replace file")));
    } else {
      preview = h("div", { className: "preview" }, h("img", { src: cur.src, alt: "Preview of " + cur.name }));
    }
    var done = cur.analysis === "done", auto = done && cur.score >= AUTO;
    var actions = cur.overridden
      ? h("div", { className: "side__actions side__actions--one" }, h(A.Button, { hierarchy: "secondary", size: "md", disabled: true }, "Score overridden"))
      : h("div", { className: "side__actions" },
          h(A.Button, { hierarchy: "secondary", size: "md", disabled: !done || auto, onClick: function () { p.onOverride(cur.id); } }, "Override score"),
          h(A.Button, { hierarchy: "primary", size: "md", iconLeading: I("refresh-cw-05"), disabled: !done || auto, onClick: function () { p.onReplace(cur.id); } }, "Replace file"));
    var info = h(A.Tooltip, { placement: "bottom", title: "DCC only reads the first version of these fields", description: "Brand guidelines; Text for design, spelling and grammar; File type and sizes. Later edits to the brief aren't checked." },
      h("button", { type: "button", className: "info-btn", "aria-label": "What the checker reads" }, I("info-circle")));
    var hint = done
      ? (cur.overridden ? "You chose to send this file with its current score. The original score stays on record."
        : auto ? "This file passed every check and is ready to send."
        : "Below " + AUTO + "%: replace the file, or override the score if the design is right as it is.")
      : null;
    var side = h("div", { className: "side" },
      h("p", { className: "side__label" }, "Confidence score"),
      h(Meter, { score: done ? cur.score : null }),
      hint ? h("p", { className: "meter__hint" }, hint) : null,
      actions,
      h("div", { className: "side__divider" }, h("span", { className: "side__divider-text" }, "Diagnostic checks", info)),
      done ? h("ul", { className: "checks" }, sorted(cur.checks).map(function (c) {
        return h("li", { key: c.key, className: "check check--" + c.state },
          I(c.state === "pass" ? "check-circle" : "alert-triangle"),
          h("div", null, h("p", { className: "check__title" }, c.title), h("p", { className: "check__text" }, c.text)));
      })) : cur.analysis === "error" ? null : h("ul", { className: "checks checks--skeleton", "aria-hidden": true }, [0, 1, 2, 3].map(function (i) { return h("li", { key: i, className: "check" }); })));

    return h(Dialog, { title: "Design confidence checker", description: "Evaluate your files before delivering to the customer.", onClose: p.onClose,
        footer: [h(A.Toggle, { key: "t", label: "Send to chat", checked: p.sendToChat, onChange: p.setSendToChat }),
                 h(A.Button, { key: "b", hierarchy: "secondary", size: "lg", onClick: p.onBack }, "Back"),
                 h(A.Tooltip, { key: "c", title: allDone ? "All files reviewed" : "Every file needs to be Auto-checked or Overridden first", placement: "top-end" },
                   h("span", null, h(A.Button, { hierarchy: "primary", size: "lg", disabled: !allDone, onClick: p.onContinue }, "Continue")))] },
      h("div", { className: "chk" },
        h("div", { className: "chk__left" },
          h(Tiles, { files: files, current: cur.id, onSelect: p.setCurrent, canEdit: !anyLoading, onEdit: p.onBack }),
          h("p", { className: "chk__fname" }, cur.name),
          preview),
        h("div", { className: "chk__right" }, side)));
  }

  /* ---------- Step 3: message for the client ---------- */
  function MessageStep(p) {
    return h(Dialog, { title: "Input your message for the client", description: "Confirm your designs and message before sending them to the client.", onClose: p.onClose,
        footer: [h(A.Toggle, { key: "t", label: "Send to chat", checked: p.sendToChat, onChange: p.setSendToChat }),
                 h(A.Button, { key: "b", hierarchy: "secondary", size: "lg", onClick: p.onBack }, "Back"),
                 h(A.Button, { key: "c", hierarchy: "primary", size: "lg", onClick: p.onContinue }, "Continue")] },
      h("div", { className: "msg" },
        h("div", null, h("h3", { className: "msg__h" }, "List of uploaded files"),
          h("div", { className: "msg__thumbs" }, p.files.map(function (f) { return h("img", { key: f.id, src: f.src, alt: f.name, title: f.name }); }))),
        h("div", { className: "msg__right" },
          h("h3", { className: "msg__h" }, "Input your message for the client"),
          h("p", { className: "msg__sub" }, "Include any specific details that you want to share based on your design process, and tag the client to notify them."),
          h("p", { className: "msg__label" }, "Your message"),
          h(A.Textarea, { "aria-label": "Your message", toolbar: true, rows: 10, value: p.message, onChange: p.setMessage }),
          p.sendToChat ? null : h("p", { className: "msg__note" }, I("info-circle"), "Send to chat is off: files go to My Files only, with no message in the conversation."))));
  }

  /* ---------- Step 4: source files ---------- */
  function SourceStep(p) {
    var files = p.files;
    return h(Dialog, { variant: "upload", icon: "upload-01", title: "Upload source files", description: "Your design evaluation is complete. Now, please provide the original source files.", onClose: p.onClose,
        footer: [h(A.Button, { key: "b", hierarchy: "secondary", size: "lg", onClick: p.onBack }, "Back"),
                 h(A.Button, { key: "c", hierarchy: "primary", size: "lg", iconLeading: I("send-01"), onClick: p.onSubmit }, "Upload & submit designs")] },
      h("div", { className: "up" },
        h(Drop, { onPick: p.onPick, onFiles: p.onFiles, hint: h("strong", null, "Upload only source files here (.ai, .zip, .psd, etc.). Optional.") }),
        h("div", { className: "up__list" },
          h("div", { className: "up__listhead" }, h("h3", { className: "up__h" }, "List of uploaded files"),
            files.length ? h(A.Button, { hierarchy: "link", size: "sm", destructive: true, onClick: function () { p.setFiles([]); } }, "Delete all") : null),
          p.error ? h(A.Alert, { color: "error", title: "Invalid file type detected", onClose: p.clearError },
            "Request designs are not allowed here. ", b("Please upload source files only.")) : null,
          !files.length && !p.error ? h("p", { className: "up__empty" }, "No files uploaded yet. Source files are optional: you can submit without them.") : null,
          files.map(function (f) {
            return h("div", { key: f.id, className: "up__row" },
              h(A.FileTypeIcon, { name: f.name }),
              f.upload < 100
                ? h("div", { className: "up__progress" }, h("span", { className: "up__progress-name" }, f.name), h(A.ProgressBar, { value: f.upload, "aria-label": "Uploading " + f.name }))
                : h("div", { className: "up__field" }, h("span", { className: "up__orig" }, "Goes to My Files › Source files, never to the chat"), h(A.Input, { "aria-label": "Source file name", value: f.name, onChange: function (v) { p.setFiles(files.map(function (x) { return x.id === f.id ? Object.assign({}, x, { name: v }) : x; })); } })),
              h(A.Button, { hierarchy: "tertiary", size: "md", destructive: true, iconOnly: I("trash-01"), "aria-label": "Delete " + f.name, onClick: function () { p.setFiles(files.filter(function (x) { return x.id !== f.id; })); } }));
          }))));
  }

  /* ---------- Small modals ---------- */
  function ReplaceModal(p) {
    var s = useState(null), pick = s[0], setPick = s[1];
    var target = p.file;
    return h(A.Modal, { open: true, icon: false, width: 480, title: "Replace file", onClose: p.onClose,
        description: "Upload a corrected version of this file. We will reanalyze it against all criteria. If it scores " + AUTO + "% or more, it will be automatically marked as checked.",
        actions: h("div", { className: "pair-actions" },
          h(A.Button, { hierarchy: "secondary", size: "lg", onClick: p.onClose }, "Cancel"),
          h(A.Button, { hierarchy: "primary", size: "lg", iconLeading: I("refresh-cw-05"), disabled: !pick, onClick: function () { p.onConfirm(pick); } }, "Replace file")) },
      pick
        ? h("div", { className: "repl-file" }, h("img", { src: pick.src, alt: "" }), h("span", null, pick.name),
            h(A.Button, { hierarchy: "tertiary", size: "sm", iconOnly: I("trash-01"), "aria-label": "Remove " + pick.name, onClick: function () { setPick(null); } }))
        : h(Drop, { hint: "JPG, PNG or WebP. Keeps the name " + target.name.replace(/\.[^.]+$/, ""),
            onPick: function () {
              var fixedName = target.sample && target.sample.fixed ? target.sample.fixed : target.name;
              setPick({ name: fixedName, src: target.src, corrected: true });
            },
            onFiles: function (fs) { var f = fs.filter(function (x) { return IMAGE_RE.test(x.name); })[0]; if (f) setPick({ name: f.name, src: URL.createObjectURL(f), corrected: true }); } }));
  }

  var SPLIT_MIN = 20, SPLIT_MAX = 80, SPLIT_KEY = "dcc-request-split";
  function clampSplit(v) { return Math.min(SPLIT_MAX, Math.max(SPLIT_MIN, Math.round(v))); }
  function readSplit() { try { var v = parseFloat(localStorage.getItem(SPLIT_KEY)); return isNaN(v) ? 62 : clampSplit(v); } catch (e) { return 62; } }
  function DivSlider(p) {
    function onPointerDown(e) {
      if (p.disabled || e.button !== 0) return;
      e.preventDefault();
      var el = e.currentTarget, grid = p.gridRef.current; if (!grid) return;
      el.setPointerCapture(e.pointerId);
      grid.classList.add("is-dragging");
      function move(ev) { var r = grid.getBoundingClientRect(); p.onChange(clampSplit((ev.clientX - r.left) / r.width * 100)); }
      function up() { grid.classList.remove("is-dragging"); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); }
      el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    }
    function onKeyDown(e) {
      if (p.disabled) return;
      var step = e.shiftKey ? 10 : 2, v = null;
      if (e.key === "ArrowLeft") v = p.value - step; else if (e.key === "ArrowRight") v = p.value + step;
      else if (e.key === "Home") v = SPLIT_MIN; else if (e.key === "End") v = SPLIT_MAX;
      if (v !== null) { e.preventDefault(); p.onChange(clampSplit(v)); }
    }
    return h("div", { className: "divslider" + (p.disabled ? " is-disabled" : ""), role: "separator", "aria-orientation": "vertical", "aria-label": p.label,
        "aria-valuemin": SPLIT_MIN, "aria-valuemax": SPLIT_MAX, "aria-valuenow": p.value, "aria-valuetext": p.value + "% brief, " + (100 - p.value) + "% conversation",
        "aria-disabled": p.disabled || undefined, tabIndex: p.disabled ? -1 : 0, onPointerDown: onPointerDown, onKeyDown: onKeyDown,
        onDoubleClick: function () { if (!p.disabled) p.onChange(62); }, title: p.disabled ? undefined : "Drag to resize. Double-click to reset." },
      h("span", { className: "divslider__rule" }),
      h("svg", { className: "divslider__dots", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true" },
        h("path", { d: P["dots-drag"], stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" })),
      h("span", { className: "divslider__rule" }));
  }

  /* ---------- Request page + flow ---------- */
  var SECTIONS = ["details", "description", "technical", "assets", "inspiration", "brand", "collaborators"];

  function App() {
    var c = useState(true), collapsed = c[0], setCollapsed = c[1];
    var dr = useState(false), drawer = dr[0], setDrawer = dr[1];
    var dm = useState(document.documentElement.getAttribute("data-theme") === "dark"), dark = dm[0], setDark = dm[1];
    useEffect(function () { document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"); }, [dark]);
    var o = useState({ details: true, description: true, technical: true, assets: false, inspiration: false, brand: false, collaborators: false }), open = o[0], setOpen = o[1];
    var allOpen = SECTIONS.every(function (k) { return open[k]; });
    function toggle(k) { return function () { var n = Object.assign({}, open); n[k] = !open[k]; setOpen(n); }; }
    var sp = useState(readSplit), split = sp[0], setSplitState = sp[1];
    function setSplit(v) { setSplitState(v); try { localStorage.setItem(SPLIT_KEY, String(v)); } catch (e) {} }
    var gridRef = useRef(null);

    var st = useState("scheduled"), status = st[0], setStatus = st[1];
    var cx_ = useState("average"), complexity = cx_[0], setComplexity = cx_[1];

    /* Conversation: activity groups and messages in order. */
    var chat0 = [
      { kind: "log", id: "a1", items: [{ id: 1, text: [b("Lucy P"), " has created this request"], time: "Friday 2:20pm" }, { id: 2, text: [b("Queue Automation"), " has set assignee to ", b("Annie C")], time: "Friday 2:20pm" }] },
      { kind: "msg", id: "m1", author: ANNIE, time: "Friday 2:20pm", body: "Hello @Lucy P! Thank you for setting this up. A designer will be assigned and we'll get started right away. Feel free to share extra notes if needed. Have a wonderful day!" },
      { kind: "log", id: "a2", items: [{ id: 3, text: [b("Annie C"), " has changed status from ", b("Queued"), " to ", b("Scheduled")], time: "Friday 2:20pm" }, { id: 4, text: [b("Annie C"), " has changed designer from ", b("Annie C"), " to ", b("Jason G")], time: "Friday 2:20pm" }] },
      { kind: "msg", id: "m2", author: JASON, time: "Friday 2:20pm", body: "@Lucy P, I'll be your designer for this project. Thanks for the detailed instructions and references! I'll create the 3 ad concepts (Lifestyle Highlight, Product Focus, and Promo). I'll share a first version shortly." }];
    var ch = useState(chat0), chat = ch[0], setChat = ch[1];

    /* Flow state: the upload session survives closing the dialog until it's submitted or discarded. */
    var stp = useState(null), step = stp[0], setStep = stp[1];
    var fl = useState([]), files = fl[0], setFiles = fl[1];
    var srcs = useState([]), sources = srcs[0], setSources = srcs[1];
    var cu = useState(null), current = cu[0], setCurrent = cu[1];
    var se = useState(false), upErr = se[0], setUpErr = se[1];
    var se2 = useState(false), srcErr = se2[0], setSrcErr = se2[1];
    var tc = useState(true), sendToChat = tc[0], setSendToChat = tc[1];
    var mg = useState(DEFAULT_MESSAGE), message = mg[0], setMessage = mg[1];
    var rs = useState(false), resumeOpen = rs[0], setResumeOpen = rs[1];
    var ov = useState(null), overrideId = ov[0], setOverrideId = ov[1];
    var rp = useState(null), replaceId = rp[0], setReplaceId = rp[1];
    var lastStep = useRef("upload");
    var fe = useState(false), failNext = fe[0], setFailNext = fe[1];
    var pr = useState(false), protoOpen = pr[0], setProtoOpen = pr[1];
    var filesRef = useRef(files); filesRef.current = files;

    function patch(id, ch) { setFiles(function (fs) { return fs.map(function (f) { return f.id === id ? Object.assign({}, f, typeof ch === "function" ? ch(f) : ch) : f; }); }); }
    function simulateUpload(list, setter) {
      list.forEach(function (f, i) {
        [35, 70, 100].forEach(function (v, k) { setTimeout(function () { setter(function (fs) { return fs.map(function (x) { return x.id === f.id ? Object.assign({}, x, { upload: v }) : x; }); }); }, 250 + i * 180 + k * 260); });
      });
    }
    function addDesigns(list) {
      setUpErr(false);
      setFiles(function (fs) { return fs.concat(list); });
      simulateUpload(list, setFiles);
    }
    function pickSamples() {
      var have = filesRef.current.map(function (f) { return f.orig; });
      var next = SAMPLES.filter(function (s) { return have.indexOf(s.orig) < 0; }).map(fromSample);
      if (next.length) addDesigns(next);
    }
    function dropDesigns(fs) {
      var ok = fs.filter(function (f) { return IMAGE_RE.test(f.name); }), bad = fs.length - ok.length;
      if (ok.length) addDesigns(ok.map(fromFile));
      if (bad) setUpErr(true);
    }
    function analyze(ids, opts) {
      ids.forEach(function (id, i) {
        patch(id, { analysis: "loading" });
        var ms = 1400 + i * 650;
        setTimeout(function () {
          var fail = opts && opts.failFirst && i === 0;
          patch(id, function (f) {
            if (fail) return { analysis: "error" };
            var s = f.corrected ? { score: 100, checks: f.sample.checks.map(function (c) { return c.state === "pass" ? c : PASS[c.key] || (c.key === "size" ? (/1920/.test(f.name) ? PASS.size916 : PASS.size11) : PASS[c.key]); }) } : f.sample;
            return { analysis: "done", score: s.score, checks: s.checks };
          });
        }, ms);
      });
    }
    function toChecker() {
      var fresh = files.filter(function (f) { return f.analysis === "idle"; }).map(function (f) { return f.id; });
      setStep("check"); lastStep.current = "check";
      if (!current || !files.some(function (f) { return f.id === current; })) setCurrent(fresh[0] || (files[0] && files[0].id));
      else if (fresh.length) setCurrent(fresh[0]);
      if (fresh.length) { analyze(fresh, { failFirst: failNext }); setFailNext(false); }
    }
    function openFlow() {
      if (files.length || sources.length) { setResumeOpen(true); return; }
      setStep("upload"); lastStep.current = "upload";
    }
    function closeFlow() { setStep(null); }
    function discard() { setFiles([]); setSources([]); setCurrent(null); setUpErr(false); setSrcErr(false); setMessage(DEFAULT_MESSAGE); setSendToChat(true); lastStep.current = "upload"; }
    function go(s) { setStep(s); lastStep.current = s; }

    function confirmOverride() {
      var id = overrideId; setOverrideId(null);
      patch(id, { overridden: true });
    }
    function confirmReplace(pick) {
      var id = replaceId; setReplaceId(null);
      patch(id, function (f) { return { name: pick.name.replace(/\.[^.]+$/, "") === f.name.replace(/\.[^.]+$/, "") ? pick.name : f.name.replace(/\.[^.]+$/, "") + (pick.name.match(/\.[^.]+$/) || [""])[0], src: pick.src, corrected: true, analysis: "loading" }; });
      setCurrent(id);
      analyze([id]);
    }
    function submit() {
      var delivered = files.slice(), now = "Just now", hasSource = sources.length > 0;
      var items = [];
      if (sendToChat) {
        var paras = message.split(/\n{2,}/);
        var body = paras.map(function (t, i) { return h("p", { key: i, className: "msg-p" }, t); });
        if (hasSource) body.splice(Math.max(1, body.length - 1), 0, h("p", { key: "src", className: "msg-p" }, h("a", { className: "msg-link", href: "#", onClick: function (e) { e.preventDefault(); } }, I("paperclip"), "Source files link")));
        items.push({ kind: "msg", id: "d" + Date.now(), author: JASON, time: now, body: body });
        items.push({ kind: "img", id: "g" + Date.now(), author: JASON, time: now, images: delivered.map(function (f) { return { src: f.src, name: f.name }; }) });
      }
      var log = [{ id: Date.now(), text: [b("Jason G"), " uploaded ", b(delivered.length + " design" + (delivered.length === 1 ? "" : "s")), " to My Files" + (hasSource ? " with source files" : "")], time: now }];
      var over = delivered.filter(function (f) { return f.overridden; }).length;
      if (over) log.push({ id: Date.now() + 1, text: [b("Jason G"), " overrode the confidence score on ", b(over + " file" + (over === 1 ? "" : "s"))], time: now });
      if (status !== "ready-for-review") log.push({ id: Date.now() + 2, text: [b("Jason G"), " has changed status from ", b(labelOf(STATUS, status)), " to ", b("Ready for review")], time: now });
      items.push({ kind: "log", id: "l" + Date.now(), items: log });
      setChat(function (c) { return c.concat(items); });
      setStatus("ready-for-review");
      setStep(null); discard();
    }
    function resetAll() { setStep(null); discard(); setChat(chat0); setStatus("scheduled"); setFailNext(false); }

    /* ----- Page ----- */
    var titleNode = h("span", { className: "title" }, "Fall collection ads",
      h("span", { className: "title__badge" }, h(A.Badge, { color: "indigo", size: "md" }, "Graphic")));
    var actions = [
      h(A.Button, { key: "files", hierarchy: "secondary", size: "lg", iconLeading: I("folder") }, "My files"),
      h(A.Button, { key: "up", hierarchy: "secondary-color", size: "lg", iconLeading: I("image-plus"), onClick: openFlow }, "Upload designs")];
    function metaItem(label, control) { return h("li", { className: "meta__item" }, h("span", { className: "meta__label" }, label), control); }
    var meta = h("ul", { className: "meta", "aria-label": "Request properties" },
      metaItem("Internal due", h(A.Badge, { color: "gray", size: "md" }, "Select a date")),
      metaItem("Due", h(A.Badge, { color: "blue", size: "md" }, "Tomorrow")),
      metaItem("Status", h(A.RequestStatusBadge, { status: status, size: "md" })),
      metaItem("Complexity", h(A.ComplexityBadge, { complexity: complexity, size: "md" })),
      metaItem("Assignee", h(A.Badge, { color: "gray", size: "md" }, "Jason G")),
      metaItem("Brand", h(A.Badge, { color: "gray", size: "md" }, "Demo brand")));

    var left = h("div", { className: "stack" },
      h("div", { className: "toolbar" }, h(A.Toggle, { label: "Expand all", checked: allOpen, onChange: function (on) { setOpen(SECTIONS.reduce(function (m, k) { m[k] = on; return m; }, {})); } })),
      h(Section, { id: "details", icon: "clipboard", title: "Request details", open: open.details, onToggle: toggle("details") },
        h("div", { className: "grid-2" },
          h(A.Select, { label: "Design type", required: true, options: [{ value: "meta", label: "Meta Ads", supportingText: "Up to 1 min" }], defaultValue: "meta" }),
          h(A.Select, { label: "Linked requests", multiple: true, options: [{ value: "r1", label: "123456 - Summer sale ads" }, { value: "r2", label: "123457 - Fall lookbook" }], defaultValue: [] }))),
      h(Section, { id: "description", icon: "file-06", title: "Design brief", open: open.description, onToggle: toggle("description"),
          aside: [h(A.Badge, { key: "ai", color: "purple", size: "sm" }, "AI generated"), h("a", { key: "vi", href: "#", onClick: function (e) { e.preventDefault(); } }, "View input")] },
        h(A.Textarea, { "aria-label": "Design brief", toolbar: true, rows: 18, defaultValue: BRIEF })),
      h(Section, { id: "technical", icon: "tool-02", title: "Technical details", open: open.technical, onToggle: toggle("technical") },
        h("div", { className: "grid-2" },
          h(A.Select, { label: "Creative direction", options: [{ value: "freedom", label: "Creative freedom" }, { value: "guidelines", label: "Follow brand guidelines" }], defaultValue: "freedom" }),
          h(A.Input, { id: "req-sizes", label: "Sizes needed", required: true, tags: [{ id: "s1", label: "1080×1080" }, { id: "s2", label: "1080×1920" }], onAddTag: function () {}, onRemoveTag: function () {} }),
          h(A.Input, { id: "req-types", label: "File types", required: true, tags: [{ id: "t1", label: ".PNG" }], onAddTag: function () {}, onRemoveTag: function () {} }),
          h(A.Select, { label: "Preferred designers", multiple: true, options: [{ value: "jason", label: "Jason G", initials: "JG" }], defaultValue: ["jason"] }))),
      h(Section, { id: "assets", icon: "layers-three-01", title: "Assets", open: open.assets, onToggle: toggle("assets") },
        h(A.FileUploadItem, { name: "Assets.zip", size: 48200000, status: "complete", onDownload: function () {} })),
      h(Section, { id: "inspiration", icon: "lightbulb-02", title: "Inspirations", open: open.inspiration, onToggle: toggle("inspiration") },
        h(A.FileUpload, { hint: "Share files or links to use as reference for inspiration." })),
      h(Section, { id: "brand", icon: "tag-01", title: "Brand details", open: open.brand, onToggle: toggle("brand") },
        h("dl", { className: "dl" },
          h("div", null, h("dt", null, "Brand name"), h("dd", null, "Demo brand")),
          h("div", null, h("dt", null, "Brand colors"), h("dd", null, "Forest green, brand orange, cream")),
          h("div", null, h("dt", null, "Typography"), h("dd", null, "Playfair Display, Poppins")),
          h("div", null, h("dt", null, "Industry"), h("dd", null, "Fashion & apparel")))),
      h(Section, { id: "collaborators", icon: "users-01", title: "Collaborators", open: open.collaborators, onToggle: toggle("collaborators") },
        h(A.Select, { label: "Add collaborators", multiple: true, options: [{ value: "jason", label: "Jason G", initials: "JG" }], defaultValue: ["jason"] })));

    var thread = h(A.ChatThread, { label: "Request conversation", input: h(A.MessageInput, { placeholder: "Send a message...", onSend: function (v) { if (v && v.trim()) setChat(chat.concat([{ kind: "msg", id: "u" + Date.now(), author: JASON, time: "Just now", body: v }])); } }) },
      chat.map(function (it) {
        if (it.kind === "log") return h(A.ActivityLog, { key: it.id, items: it.items, max: 4 });
        if (it.kind === "img") return h(A.Message, { key: it.id, author: it.author, time: it.time, images: it.images });
        return h(A.Message, { key: it.id, author: it.author, time: it.time }, it.body);
      }));

    var right = h("aside", { className: "aside", "aria-label": "Conversation" }, thread);

    /* ----- Flow ----- */
    var flow = null;
    if (step === "upload") flow = h(UploadStep, { files: files, setFiles: setFiles, onPick: pickSamples, onFiles: dropDesigns, error: upErr, clearError: function () { setUpErr(false); },
      onClose: closeFlow, onBack: function () { if (files.some(function (f) { return f.analysis !== "idle"; })) go("check"); else closeFlow(); }, onContinue: toChecker });
    if (step === "check" && files.length) flow = h(CheckerStep, { files: files, current: current, setCurrent: setCurrent, sendToChat: sendToChat, setSendToChat: setSendToChat,
      onClose: closeFlow, onBack: function () { go("upload"); }, onContinue: function () { go("message"); },
      onOverride: setOverrideId, onReplace: setReplaceId });
    if (step === "message") flow = h(MessageStep, { files: files, message: message, setMessage: setMessage, sendToChat: sendToChat, setSendToChat: setSendToChat,
      onClose: closeFlow, onBack: function () { go("check"); }, onContinue: function () { go("source"); } });
    if (step === "source") flow = h(SourceStep, { files: sources, setFiles: setSources, error: srcErr, clearError: function () { setSrcErr(false); },
      onPick: function () { if (sources.length) return; var f = { id: newId(), name: "source - AccountName.zip", upload: 0 }; setSrcErr(false); setSources([f]); simulateUpload([f], setSources); },
      onFiles: function (fs) {
        var ok = fs.filter(function (f) { return !IMAGE_RE.test(f.name); }), bad = fs.length - ok.length;
        if (ok.length) { var list = ok.map(function (f) { return { id: newId(), name: f.name, upload: 0 }; }); setSources(function (s) { return s.concat(list); }); simulateUpload(list, setSources); }
        if (bad) setSrcErr(true);
      },
      onClose: closeFlow, onBack: function () { go("message"); }, onSubmit: submit });

    var overrideFile = files.filter(function (f) { return f.id === overrideId; })[0];
    var replaceFile = files.filter(function (f) { return f.id === replaceId; })[0];

    var proto = h("div", { className: "proto" },
      protoOpen ? h("div", { className: "proto__panel", role: "region", "aria-label": "Prototype controls" },
        h("p", null, "Prototype controls, not part of the product. Click a drop zone to add the demo files, or drag in your own images."),
        h(A.Button, { hierarchy: "tertiary", size: "sm", onClick: function () { setFailNext(true); } }, failNext ? "Next analysis: file 1 will fail ✓" : "Make the next analysis fail on file 1"),
        h(A.Button, { hierarchy: "tertiary", size: "sm", onClick: function () { setStep("upload"); lastStep.current = "upload"; setUpErr(true); } }, "Show the invalid file error"),
        h(A.Button, { hierarchy: "tertiary", size: "sm", onClick: resetAll }, "Reset the prototype")) : null,
      h(A.Button, { hierarchy: "secondary", size: "sm", onClick: function () { setProtoOpen(!protoOpen); }, "aria-expanded": protoOpen }, protoOpen ? "Hide prototype controls" : "Prototype controls"));

    return h("div", { className: "shell" },
      h(A.TopbarNavigation, { sidebarCollapsed: collapsed, menuOpen: drawer,
        onToggleSidebar: function () { if (window.matchMedia("(max-width: 639px)").matches) setDrawer(true); else setCollapsed(!collapsed); },
        avatar: { initials: "JG", name: "Jason G" },
        accountMenu: h(A.AccountMenu, { role: "designer", darkMode: dark, onDarkModeChange: setDark }),
        notificationsPanel: h(A.NotificationsPanel, { items: [{ id: 1, name: "Lucy P", initials: "LP", time: "Friday", message: "created Fall collection ads", unread: true }] }) }),
      h("div", { className: "shell__body" },
        h(A.SidebarMenu, { role: "designer", active: "requests", collapsed: collapsed, open: drawer, onClose: function () { setDrawer(false); }, onNavigate: function () {} }),
        h("main", { className: "panel" },
          h("div", { className: "panel__inner" },
            h("header", { className: "header" }, h(A.PageHeader, { title: titleNode, onBack: function () {}, backLabel: "Back to requests", actions: actions }), meta),
            h("div", { className: "layout", ref: gridRef, style: { gridTemplateColumns: "minmax(0, " + split + "fr) 24px minmax(0, " + (100 - split) + "fr)" } },
              left,
              h(DivSlider, { value: split, onChange: setSplit, gridRef: gridRef, label: "Resize brief and conversation panels" }),
              right)))),
      flow,
      resumeOpen ? h(A.Modal, { open: true, icon: h("span", { className: "modal-ficon modal-ficon--brand" }, I("edit-05")), title: "You have an upload in progress",
          description: "We found files from your last session still pending review. You can pick up where you left off or start fresh with new files.", width: 400,
          onClose: function () { setResumeOpen(false); },
          actions: h("div", { className: "stack-actions" },
            h(A.Button, { hierarchy: "primary", size: "lg", onClick: function () { setResumeOpen(false); var s = lastStep.current; setStep(s === "check" && !files.length ? "upload" : s); } }, "Continue where I left off"),
            h(A.Button, { hierarchy: "secondary", size: "lg", onClick: function () { setResumeOpen(false); discard(); setStep("upload"); } }, "Start over with new files")) }) : null,
      overrideFile ? h(A.Modal, { open: true, icon: h("span", { className: "modal-ficon modal-ficon--warning" }, I("alert-triangle")), title: "Override AI score?", width: 400,
          description: "Are you sure you want to override the score and submit the design file with this criteria? The original score (" + overrideFile.score + "%) stays on record.",
          onClose: function () { setOverrideId(null); },
          actions: h("div", { className: "pair-actions" },
            h(A.Button, { hierarchy: "secondary", size: "lg", onClick: function () { setOverrideId(null); } }, "Cancel"),
            h(A.Button, { hierarchy: "primary", size: "lg", onClick: confirmOverride }, "Confirm override")) }) : null,
      replaceFile ? h(ReplaceModal, { file: replaceFile, onClose: function () { setReplaceId(null); }, onConfirm: confirmReplace }) : null,
      proto);
  }

  ReactDOM.createRoot(document.getElementById("app")).render(h(App));
})();
