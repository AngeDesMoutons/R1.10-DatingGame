Config.passages.nobr = true;

// Les images sont dans assets/ à la racine du projet.
// En ligne, le build copie assets/ dans dist/ : le chemin "assets/..." marche.
// En local, dist/index.html ne voit pas assets/ : on réessaie avec "../assets/...".
document.addEventListener("error", function (ev) {
	var img = ev.target;
	if (img.tagName === "IMG" && !img.dataset.retry) {
		var src = img.getAttribute("src") || "";
		if (src.indexOf("assets/") === 0) {
			img.dataset.retry = "1";
			img.src = "../" + src;
		}
	}
}, true);

Config.navigation.override = function (passage) {
	if (State.variables.genance >= 100) {
		return "Fin_Police";
	}
};
