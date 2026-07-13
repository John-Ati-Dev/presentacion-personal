const $ = (id) => document.getElementById(id);

const splitList = (text, sep = ',') => text.split(sep).map((s) => s.trim());
