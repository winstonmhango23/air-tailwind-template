<script>
	let isOpen = $state(false);
</script>

<nav class="flex items-center justify-between px-6 md:px-12 py-6 bg-white shadow-sm">
	<!-- Logo -->
	<div class="text-lg font-bold text-primary">Consulting</div>

	<!-- Desktop Menu -->
	<div class="hidden md:flex items-center gap-8 flex-1 ml-12">
		<a href="/about-us" class="text-sm text-foreground hover:text-primary transition">About us</a>
		
		<div class="relative group">
			<button class="text-sm text-foreground hover:text-primary transition flex items-center gap-1" aria-label="Services">
				Services
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
				</svg>
			</button>
		</div>

		<div class="relative group">
			<button class="text-sm text-foreground hover:text-primary transition flex items-center gap-1" aria-label="Cases">
				Cases
				<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
				</svg>
			</button>
		</div>

		<a href="/reviews" class="text-sm text-foreground hover:text-primary transition">Reviews</a>
		<a href="/blog" class="text-sm text-foreground hover:text-primary transition">Blog</a>
		<a href="/contacts" class="text-sm text-foreground hover:text-primary transition">Contacts</a>
	</div>

	<!-- Start Button -->
	<button class="hidden md:block px-6 py-2 border-2 border-foreground text-foreground text-sm rounded-full hover:bg-foreground hover:text-white transition" aria-label="Start">
		Start
	</button>

	<!-- Mobile Menu Button -->
	<button
		onclick={() => (isOpen = !isOpen)}
		class="md:hidden p-2 text-foreground"
		aria-label="Toggle Menu"
	>
		<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
		</svg>
	</button>
</nav>
