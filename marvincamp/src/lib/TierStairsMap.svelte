<script>
	import tierStairs from '../assets/tierStairs.json';

	export let onClose;

	const minMapZoom = 13;
	const maxMapZoom = 19;
	const mapCenter = {
		latitude: tierStairs.reduce((sum, point) => sum + point.latitude, 0) / tierStairs.length,
		longitude: tierStairs.reduce((sum, point) => sum + point.longitude, 0) / tierStairs.length
	};
	let mapZoom = 16;
	let mapTiles = getMapTiles(mapCenter.latitude, mapCenter.longitude, mapZoom);
	let panX = 0;
	let panY = 0;
	let dragStart = null;

	$: mapTiles = getMapTiles(mapCenter.latitude, mapCenter.longitude, mapZoom);
	$: markers = tierStairs.map((point) => {
		const pointPosition = getWorldPosition(point.latitude, point.longitude, mapZoom);
		const centerPosition = getWorldPosition(mapCenter.latitude, mapCenter.longitude, mapZoom);
		const ratingValues = Object.values(point.ratings);

		return {
			...point,
			x: pointPosition.x - centerPosition.x,
			y: pointPosition.y - centerPosition.y,
			averageRating: (
				ratingValues.reduce((total, rating) => total + rating, 0) / ratingValues.length
			).toFixed(1)
		};
	});

	function getWorldPosition(latitude, longitude, zoom) {
		const scale = 2 ** zoom * 256;
		const latitudeRadians = (latitude * Math.PI) / 180;

		return {
			x: ((longitude + 180) / 360) * scale,
			y: ((1 - Math.log(Math.tan(latitudeRadians) + 1 / Math.cos(latitudeRadians)) / Math.PI) / 2) * scale
		};
	}

	function getMapTiles(latitude, longitude, zoom) {
		const centerPosition = getWorldPosition(latitude, longitude, zoom);
		const tileX = Math.floor(centerPosition.x / 256);
		const tileY = Math.floor(centerPosition.y / 256);
		const offsetX = centerPosition.x - tileX * 256;
		const offsetY = centerPosition.y - tileY * 256;

		return [-2, -1, 0, 1, 2].flatMap((xOffset) =>
			[-2, -1, 0, 1, 2].map((yOffset) => ({
				url: `https://tile.openstreetmap.org/${zoom}/${tileX + xOffset}/${tileY + yOffset}.png`,
				left: xOffset * 256 - offsetX,
				top: yOffset * 256 - offsetY
			}))
		);
	}

	function startMapDrag(event) {
		if (
			event.button !== 0 ||
			(event.target instanceof Element && event.target.closest('a, button'))
		) {
			return;
		}

		dragStart = {
			pointerId: event.pointerId,
			x: event.clientX - panX,
			y: event.clientY - panY
		};
		event.currentTarget.setPointerCapture(event.pointerId);
	}

	function moveMap(event) {
		if (!dragStart || event.pointerId !== dragStart.pointerId) return;
		panX = event.clientX - dragStart.x;
		panY = event.clientY - dragStart.y;
	}

	function stopMapDrag(event) {
		if (!dragStart || event.pointerId !== dragStart.pointerId) return;
		dragStart = null;
		if (event.currentTarget.hasPointerCapture(event.pointerId)) {
			event.currentTarget.releasePointerCapture(event.pointerId);
		}
	}

	function changeZoom(amount) {
		mapZoom = Math.min(maxMapZoom, Math.max(minMapZoom, mapZoom + amount));
		panX = 0;
		panY = 0;
	}

	function handleKeydown(event) {
		if (event.key === 'Escape') onClose();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div
	class="map-overlay"
	role="presentation"
	onclick={(event) => {
		if (event.target === event.currentTarget) onClose();
	}}
>
	<section class="map-window" role="dialog" aria-modal="true" aria-labelledby="map-title">
		<header class="map-toolbar">
			<h2 id="map-title">TierStairs</h2>
			<button class="map-close" type="button" aria-label="Fermer la carte" onclick={onClose}>
				&times;
			</button>
		</header>
		<div
			class="lyon-map"
			class:dragging={dragStart !== null}
			role="region"
			aria-label="Carte OpenStreetMap des escaliers référencés"
			onpointerdown={startMapDrag}
			onpointermove={moveMap}
			onpointerup={stopMapDrag}
			onpointercancel={stopMapDrag}
		>
			<div class="map-content" style:transform={`translate(${panX}px, ${panY}px)`}>
				<div class="map-tiles" aria-hidden="true">
					{#each mapTiles as tile}
						<img
							class="map-tile"
							src={tile.url}
							alt=""
							draggable="false"
							style:left={`calc(50% + ${tile.left}px)`}
							style:top={`calc(50% + ${tile.top}px)`}
						/>
					{/each}
				</div>
				{#each markers as marker}
					<div
						class="map-marker"
						role="note"
						aria-label={`${marker.address}: moyenne ${marker.averageRating} sur 10`}
						style:left={`calc(50% + ${marker.x}px)`}
						style:top={`calc(50% + ${marker.y}px)`}
					>
						<div class="marker-note">
							<span>{marker.address}</span>
							<strong>{marker.averageRating}</strong>
						</div>
						<span class="marker-pin" aria-hidden="true"></span>
					</div>
				{/each}
			</div>
			<div class="map-controls" aria-label="Contrôles du zoom">
				<button
					type="button"
					aria-label="Zoomer"
					title="Zoomer"
					disabled={mapZoom >= maxMapZoom}
					onclick={() => changeZoom(1)}
				>+</button>
				<button
					type="button"
					aria-label="Dézoomer"
					title="Dézoomer"
					disabled={mapZoom <= minMapZoom}
					onclick={() => changeZoom(-1)}
				>−</button>
			</div>
			<a
				class="map-attribution"
				href="https://www.openstreetmap.org/copyright"
				target="_blank"
				rel="noopener noreferrer"
			>
				© OpenStreetMap
			</a>
		</div>
	</section>
</div>
