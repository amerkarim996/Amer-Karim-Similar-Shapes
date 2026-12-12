// Amer Karim Similar Shapes and Scale Factors - the factor between two similar shapes, a missing side,
// how the area and the volume grow with that factor, and whether two triangles really are similar (no DOM)
(function (root) {
  'use strict';

  function positive(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  function scaleFactor(fromLength, toLength) {
    var a = positive(fromLength, 'الطول في الشكل الأول');
    var b = positive(toLength, 'الطول في الشكل التاني');
    return { factor: b / a, from: a, to: b, enlargement: b > a };
  }

  function missingLength(knownA, knownB, newA) {
    var a = positive(knownA, 'الطول المعروف في الشكل الأول');
    var b = positive(knownB, 'الطول المقابل في الشكل التاني');
    var c = positive(newA, 'الطول التاني في الشكل الأول');
    return { length: b / a * c, factor: b / a, from: a, to: b, given: c };
  }

  function areaScale(factor) {
    var k = positive(factor, 'معامل التكبير');
    return { factor: k * k, linear: k };
  }

  function volumeScale(factor) {
    var k = positive(factor, 'معامل التكبير');
    return { factor: k * k * k, linear: k };
  }

  function scaleArea(fromArea, factor) {
    var a = positive(fromArea, 'المساحة الأصلية');
    var k = positive(factor, 'معامل التكبير');
    return { area: a * k * k, factor: k };
  }

  function scaleVolume(fromVolume, factor) {
    var v = positive(fromVolume, 'الحجم الأصلي');
    var k = positive(factor, 'معامل التكبير');
    return { volume: v * k * k * k, factor: k };
  }

  function similarTriangles(first, second) {
    if (!Array.isArray(first) || !Array.isArray(second)) throw new Error('كل مثلث لازم يكون ثلاث أطوال');
    if (first.length !== 3 || second.length !== 3) throw new Error('كل مثلث لازم يكون فيه ثلاثة أطوال');
    var a = first.map(function (v, i) { return positive(v, 'الطول رقم ' + (i + 1) + ' في المثلث الأول'); });
    var b = second.map(function (v, i) { return positive(v, 'الطول رقم ' + (i + 1) + ' في المثلث التاني'); });
    var ratio = b[0] / a[0];
    var same = b.every(function (v, i) { return Math.abs(v / a[i] - ratio) < 1e-9; });
    return {
      similar: same,
      factor: ratio,
      ratios: a.map(function (v, i) { return b[i] / v; }),
      areaFactor: ratio * ratio,
      volumeFactor: ratio * ratio * ratio
    };
  }

  function similarRectangles(width1, height1, width2, height2) {
    var w1 = positive(width1, 'عرض الأول'), h1 = positive(height1, 'ارتفاع الأول');
    var w2 = positive(width2, 'عرض التاني'), h2 = positive(height2, 'ارتفاع التاني');
    var factor = w2 / w1;
    var same = Math.abs(h2 / h1 - factor) < 1e-9;
    return { similar: same, factor: factor, areaFactor: factor * factor, heightRatio: h2 / h1 };
  }

  var api = {
    scaleFactor: scaleFactor,
    missingLength: missingLength,
    areaScale: areaScale,
    volumeScale: volumeScale,
    scaleArea: scaleArea,
    scaleVolume: scaleVolume,
    similarTriangles: similarTriangles,
    similarRectangles: similarRectangles
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.SimilarShapes = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);