<script>
	let mouseX = 0;
	let mouseY = 0;

	function handleMouseMove(e) {
		mouseX = e.clientX;
		mouseY = e.clientY;
	}
</script>

<div onmousemove={handleMouseMove} class="relative min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 overflow-hidden" role="region">
	<!-- Ring 1 - Outermost -->
	<div
		class="absolute rounded-full"
		style="width: 600px; height: 600px; border: 40px solid rgba(167, 243, 208, 0.15); filter: blur(15px);"
	></div>

	<!-- Ring 2 -->
	<div
		class="absolute rounded-full"
		style="width: 480px; height: 480px; border: 35px solid rgba(136, 234, 172, 0.2); filter: blur(12px);"
	></div>

	<!-- Ring 3 -->
	<div
		class="absolute rounded-full"
		style="width: 360px; height: 360px; border: 30px solid rgba(110, 231, 183, 0.25); filter: blur(10px);"
	></div>

	<!-- Ring 4 - Innermost -->
	<div
		class="absolute rounded-full"
		style="width: 240px; height: 240px; border: 25px solid rgba(52, 211, 153, 0.3); filter: blur(8px);"
	></div>

	<!-- Content overlay -->
	<div class="absolute inset-0 flex flex-col items-center justify-center z-10">
		<!-- Profile headshots -->
		<div class="mb-2 flex justify-center items-center">
			<img src="https://i.pravatar.cc/150?img=12" alt="Team member 1" class="w-10 h-10 rounded-full border-2 border-white shadow-md relative z-[6]" />
			<img src="https://i.pravatar.cc/150?img=33" alt="Team member 2" class="w-10 h-10 rounded-full border-2 border-white shadow-md relative -ml-3 z-[5]" />
			<img src="https://i.pravatar.cc/150?img=47" alt="Team member 3" class="w-10 h-10 rounded-full border-2 border-white shadow-md relative -ml-3 z-[4]" />
			<img src="https://i.pravatar.cc/150?img=56" alt="Team member 4" class="w-10 h-10 rounded-full border-2 border-white shadow-md relative -ml-3 z-[3]" />
			<img src="https://i.pravatar.cc/150?img=64" alt="Team member 5" class="w-10 h-10 rounded-full border-2 border-white shadow-md relative -ml-3 z-[2]" />
			<img src="https://i.pravatar.cc/150?img=68" alt="Team member 6" class="w-10 h-10 rounded-full border-2 border-white shadow-md relative -ml-3 z-[1]" />
		</div>
		
		<!-- Star rating -->
		<div class="flex items-center gap-0.5">
			<svg class="w-5 h-5 fill-yellow-400" viewBox="0 0 20 20">
				<path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
			</svg>
			<svg class="w-5 h-5 fill-yellow-400" viewBox="0 0 20 20">
				<path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
			</svg>
			<svg class="w-5 h-5 fill-yellow-400" viewBox="0 0 20 20">
				<path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
			</svg>
			<svg class="w-5 h-5 fill-yellow-400" viewBox="0 0 20 20">
				<path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
			</svg>
			<svg class="w-5 h-5 fill-yellow-400" viewBox="0 0 20 20">
				<path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
			</svg>
		</div>

		<!-- Title -->
		<h1 class="text-5xl font-bold text-slate-900 text-center mb-4 max-w-3xl">
			Technology, support, growth<br />— all in one window
		</h1>

		<!-- Description -->
		<p class="text-slate-600 text-center mb-8 max-w-xl">
			We help businesses receive grants, create products,<br />and enter the market.
		</p>

		<!-- CTA Section -->
		<div class="flex items-center gap-3">
			<button class="px-6 py-2 bg-teal-500 text-white rounded-full font-medium hover:bg-teal-600 transition-colors">
				Get a consultation
			</button>
			<div class="w-10 h-10 rounded-full border-2 border-teal-500 flex items-center justify-center">
				<span class="text-teal-500 font-bold">→</span>
			</div>
		</div>
	</div>
</div>
