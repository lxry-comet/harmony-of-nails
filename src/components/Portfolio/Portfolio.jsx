import { useEffect, useMemo, useState } from 'react'
import styles from './Portfolio.module.css'

const IMG = `${import.meta.env.BASE_URL}images/`
// encodeURI нужен для файлов с польскими буквами (laminacja-rzęs, farbką)
const img = file => encodeURI(`${IMG}${file}`)

// item(подпись, ...файлы) -> { caption, images }
const item = (caption, ...files) => ({ caption, images: files.map(img) })

const categories = [
	{
		title: 'Manicure',
		items: [
			item(
				'Przedłużanie żelem na formie',
				'PrzedłużanieZelemNaFormie_01.jpg',
				'PrzedłużanieZelemNaFormie_02.jpg'
			),
			item(
				'Odnowa żelowa',
				'OdnowaZelowa_01.jpg',
				'OdnowaZelowa_02.jpg',
				'OdnowaZelowa_03.jpg',
				'OdnowaZelowa_04.jpeg'
			),
			item(
				'Manicure hybrydowy',
				'ManicureHybrydowy_01.jpg',
				'ManicureHybrydowy_02.jpg',
				'ManicureHybrydowy_03.jpg',
				'ManicureHybrydowy_04.jpg'
			)
		]
	},
	{
		title: 'Stylizacja rzęs',
		items: [
			item('Założenie 1:1', '1do1.jpg'),
			item('Założenie 2:1', '2do1.jpg'),
			item('Założenie 3-4D', '3na4do1.jpg'),
			item('Założenie 5-6D', '5na6do1.jpg'),
			item('Założenie 6D+', '6Dplus.jpg'),
			item('Efekt Kim', 'Efekt-Kim.jpg'),
			item('Mokry efekt', 'mokry-efekt.jpg'),
			item('Połówka', 'polowka.jpg'),
			item('Stylizacja dolnych rzęs', 'stylizacja-dolnych-rzes.jpg'),
			item('Laminacja rzęs', 'laminacja-rzęs.jpg')
		]
	},
	{
		title: 'Stylizacja i regulacja brwi',
		items: [
			item('Stylizacja brwi', 'stylizacja-brwi.jpg'),
			item('Regulacja brwi', 'regulacja-brwi.jpg'),
			item('Laminacja brwi z farbką', 'laminacja-brwi-z-farbką.jpg')
		]
	},
	{
		title: 'Pedicure',
		items: [
			item('Pedicure hybrydowy', 'pedicure-hybrydowy.jpg'),
			item('Opracowanie podeszwy stóp', 'opracowanie-podeszwy-stop.jpg')
		]
	}
]

export default function Portfolio() {
	const [selectedImage, setSelectedImage] = useState(null)
	const [failed, setFailed] = useState(() => new Set())

	const handleError = src =>
		setFailed(prev => (prev.has(src) ? prev : new Set(prev).add(src)))

	// категория показывается только если в ней есть хотя бы одно загруженное фото
	const portfolioGroups = useMemo(
		() =>
			categories
				.map(category => ({
					title: category.title,
					photos: category.items
						.flatMap(it =>
							it.images.map(src => ({
								src,
								caption: it.caption,
								alt: `${category.title} – ${it.caption}`
							}))
						)
						.filter(photo => !failed.has(photo.src))
				}))
				.filter(group => group.photos.length > 0),
		[failed]
	)

	useEffect(() => {
		if (!selectedImage) {
			document.documentElement.style.overflow = ''
			document.body.style.overflow = ''
			return undefined
		}

		document.documentElement.style.overflow = 'hidden'
		document.body.style.overflow = 'hidden'

		return () => {
			document.documentElement.style.overflow = ''
			document.body.style.overflow = ''
		}
	}, [selectedImage])

	return (
		<section className={styles.section} id='portfolio'>
			<h2 className={styles.title}>Portfolio usług</h2>
			<p className={styles.subtitle}>
				Kliknij zdjęcie, aby je powiększyć, a potem zamknij klikając w ciemne
				tło lub przycisk X.
			</p>

			<div className={styles.groups}>
				{portfolioGroups.map(group => (
					<div key={group.title} className={styles.group}>
						<h3 className={styles.groupTitle}>{group.title}</h3>
						<div className={styles.imageRow}>
							{group.photos.map(photo => (
								<figure key={photo.src} className={styles.item}>
									<button
										type='button'
										className={styles.imageButton}
										onClick={() =>
											setSelectedImage({ src: photo.src, alt: photo.alt })
										}
									>
										<img
											className={styles.thumb}
											src={photo.src}
											alt={photo.alt}
											loading='lazy'
											onError={() => handleError(photo.src)}
										/>
									</button>
									<figcaption className={styles.caption}>
										{photo.caption}
									</figcaption>
								</figure>
							))}
						</div>
					</div>
				))}
			</div>

			{selectedImage && (
				<div
					className={styles.lightbox}
					onClick={() => setSelectedImage(null)}
					role='dialog'
					aria-modal='true'
					aria-label='Podgląd zdjęcia'
				>
					<button
						type='button'
						className={styles.closeButton}
						onClick={() => setSelectedImage(null)}
						aria-label='Zamknij podgląd'
					>
						×
					</button>
					<img
						className={styles.lightboxImage}
						src={selectedImage.src}
						alt={selectedImage.alt}
						onClick={event => event.stopPropagation()}
					/>
				</div>
			)}
		</section>
	)
}