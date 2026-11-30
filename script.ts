function setAge() {
	const birth = 719141700 * 1000;
	const now = Date.now();

	// JS isn't great with dates that are a duration
	const age = new Date(now - birth).getFullYear() - 1970;

	const element = document.getElementById('age');
	if (element) {
		element.innerText = age.toString();
	}
}

function setItemIndex() {
	const items = document.querySelectorAll<HTMLLIElement>('ul:first-of-type > li');
	items.forEach((item, index) => {
		item.style.setProperty('--index', (index + 1).toString());
	});
}

// Module scripts run deferred, so no need for DOMContentLoaded
setAge();
setItemIndex();
