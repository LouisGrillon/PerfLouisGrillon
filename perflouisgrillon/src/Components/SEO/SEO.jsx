import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://www.louisgrillonperformance.com'

const pages = {
    '/': {
        title: 'Louis Grillon Performance | Trial & Préparation Physique',
        description: 'Découvrez Louis Grillon Performance : athlète de haut niveau en Trial, entraîneur de Trial et préparateur physique. Coaching, stages et accompagnement sportif personnalisé.'
    },

    '/welcome': {
        title: 'Bienvenue | Louis Grillon Performance',
        description: 'Découvrez Louis Grillon Performance, son univers sportif, ses activités de coaching Trial, ses stages et son accompagnement en préparation physique.'
    },

    '/about': {
        title: 'À propos | Louis Grillon Performance',
        description: 'Découvrez le parcours de Louis Grillon, athlète de haut niveau en Trial, entraîneur et préparateur physique.'
    },

    '/stages': {
        title: 'Stages de Trial | Louis Grillon Performance',
        description: 'Découvrez les stages de Trial proposés par Louis Grillon Performance pour développer votre technique et progresser.'
    },

    '/partners': {
        title: 'Partenaires | Louis Grillon Performance',
        description: 'Découvrez les partenaires qui accompagnent Louis Grillon dans son parcours sportif et ses activités professionnelles.'
    },

    '/gallery': {
        title: 'Galerie photos Trial | Louis Grillon Performance',
        description: 'Découvrez en images le parcours sportif de Louis Grillon, ses compétitions et sa pratique du Trial à travers les années.'
    },

    '/video': {
        title: 'Galerie vidéos Trial | Louis Grillon Performance',
        description: 'Retrouvez les vidéos de Trial de Louis Grillon Performance et découvrez son univers sportif.'
    },

    '/contact': {
        title: 'Contact | Louis Grillon Performance',
        description: 'Contactez Louis Grillon Performance pour vos demandes de coaching, de stages de Trial et de préparation physique.'
    }
}

function updateMeta(attribute, name, content) {
    let meta = document.querySelector(
        `meta[${attribute}="${name}"]`
    )

    if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute(attribute, name)
        document.head.appendChild(meta)
    }

    meta.setAttribute('content', content)
}

function SEO() {
    const { pathname } = useLocation()

    useEffect(() => {
        const path = pathname.replace(/\/+$/, '') || '/'
        const page = pages[path]
        const metadata = page || pages['/']
        const url = `${SITE_URL}${path}`

        // Identifier les pages administratives
        const isPrivatePage = ['/login', '/admin'].includes(
            path.toLowerCase()
        )

        // Gestion de l'indexation Google
        if (isPrivatePage) {
            updateMeta('name', 'robots', 'noindex, follow')
        } else {
            const robots = document.querySelector(
                'meta[name="robots"]'
            )

            if (robots) {
                robots.remove()
            }
        }

        // Titre de la page
        document.title = metadata.title

        // Description SEO
        updateMeta('name', 'description', metadata.description)

        // URL canonique
        let canonical = document.querySelector(
            'link[rel="canonical"]'
        )

        if (page) {
            if (!canonical) {
                canonical = document.createElement('link')
                canonical.setAttribute('rel', 'canonical')
                document.head.appendChild(canonical)
            }

            canonical.setAttribute('href', url)
        } else if (canonical) {
            canonical.remove()
        }

        // Open Graph
        updateMeta('property', 'og:title', metadata.title)
        updateMeta('property', 'og:description', metadata.description)
        updateMeta('property', 'og:url', url)

        // Twitter
        updateMeta('name', 'twitter:title', metadata.title)
        updateMeta('name', 'twitter:description', metadata.description)

    }, [pathname])

    return null
}

export default SEO
