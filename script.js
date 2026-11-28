(() => {
	const INTERVAL = 6000; // ms each slide stays visible – change to go faster/slower

	const hero = document.getElementById('hero');
	const slides = [...hero.querySelectorAll('.slide')];
	const dotsWrap = document.getElementById('dots');
	const playBtn = document.getElementById('playBtn');

	hero.style.setProperty('--interval', INTERVAL + 'ms');

	let current = 0;
	let playing = true;

	// build one dot per slide
	const dots = slides.map((_, i) => {
		const b = document.createElement('button');
		b.className = 'dot';
		b.type = 'button';
		b.setAttribute('role', 'tab');
		b.setAttribute('aria-label', 'Diapozitiv ' + (i + 1));
		b.innerHTML = '<span class="fill"></span>';
		b.addEventListener('click', () => goTo(i));
		b.querySelector('.fill').addEventListener('animationend', () => {
			if (playing) goTo((current + 1) % slides.length);
		});
		dotsWrap.appendChild(b);
		return b;
	});

	function goTo(index) {
		current = index;
		slides.forEach((s, i) => s.classList.toggle('active', i === index));
		dots.forEach((d, i) => {
			d.classList.remove('active');
			d.setAttribute('aria-selected', i === index);
			if (i === index) {
				void d.offsetWidth; // restart the progress animation
				d.classList.add('active');
			}
		});
	}

	function setPlaying(state) {
		playing = state;
		hero.classList.toggle('paused', !state);
		playBtn.setAttribute('aria-label', state ? 'Premor' : 'Predvajaj');
	}

	playBtn.addEventListener('click', () => setPlaying(!playing));

	goTo(0);
})();


// ---------- Side menu ----------
(() => {
	const menuBtn = document.getElementById('menuBtn');
	const menu = document.getElementById('sideMenu');
	const overlay = document.getElementById('menuOverlay');
	const closeBtn = document.getElementById('menuClose');

	function setMenu(open) {
		document.body.classList.toggle('menu-open', open);
		menu.toggleAttribute('inert', !open);
		menuBtn.setAttribute('aria-expanded', open);
		(open ? closeBtn : menuBtn).focus();
	}

	menuBtn.addEventListener('click', (e) => {
		e.preventDefault();
		setMenu(true);
	});
	closeBtn.addEventListener('click', () => setMenu(false));
	overlay.addEventListener('click', () => setMenu(false));
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
			setMenu(false);
		}
	});
})();
