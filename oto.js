// 発音を流す
var oto = new Audio();
var nokori = [];      // 「続けて聞く」の残り
var tsuzukeBtn = null;

// 聞いている行に色をつける
function iro(tr) {
	var all = document.getElementsByTagName('tr');
	for (var i = 0; i < all.length; i++) {
		if (all[i].className == 'ima') all[i].className = '';
	}
	if (tr && tr.className == '') tr.className = 'ima';
}

function nagasu(tr, file, hayasa) {
	var p = document.getElementsByTagName('audio');
	for (var i = 0; i < p.length; i++) p[i].pause();
	oto.pause();
	oto.src = file;
	oto.playbackRate = hayasa || 1;
	iro(tr);
	oto.play();
}

// 「聞く」「ゆっくり」
function kiku(btn, file, hayasa) {
	tomeru();
	nagasu(btn.parentNode.parentNode, file, hayasa);
}

function tomeru() {
	nokori = [];
	if (tsuzukeBtn) tsuzukeBtn.value = '続けて聞く';
	tsuzukeBtn = null;
}

// 「続けて聞く」
function tsuzuke(btn, id) {
	if (tsuzukeBtn == btn) {
		tomeru();
		oto.pause();
		iro();
		return;
	}
	tomeru();
	tsuzukeBtn = btn;
	btn.value = '止める';
	var tr = document.getElementById(id).getElementsByTagName('tr');
	for (var i = 0; i < tr.length; i++) {
		if (tr[i].id) nokori.push(tr[i]);
	}
	tsugi();
}
function tsugi() {
	if (nokori.length == 0) {
		iro();
		tomeru();
		return;
	}
	var tr = nokori.shift();
	nagasu(tr, 'audio/' + tr.id + '.mp3');
}
oto.onended = function () {
	if (nokori.length) setTimeout(function () { if (nokori.length) tsugi(); }, 700);
	else tsugi();
};

// 下のプレーヤーと一緒に鳴らないようにする
document.addEventListener('play', function (e) {
	oto.pause();
	var p = document.getElementsByTagName('audio');
	for (var i = 0; i < p.length; i++) {
		if (p[i] != e.target) p[i].pause();
	}
}, true);

// QRコードで開いた時、その文を画面のまん中に出す
function qr() {
	var all = document.getElementsByTagName('tr');
	for (var i = 0; i < all.length; i++) {
		if (all[i].className == 'qr') all[i].className = '';
	}
	var tr = document.getElementById(location.hash.replace('#', ''));
	if (!tr || tr.tagName != 'TR') return;
	tr.className = 'qr';
	var y = tr.getBoundingClientRect().top + window.pageYOffset;
	window.scrollTo(0, y - window.innerHeight / 3);
}
window.onload = function () { setTimeout(qr, 50); };
window.onhashchange = qr;
