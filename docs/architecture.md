# Architecture Summary

This document describes the public, high-level architecture of the Digital Terrene website without exposing production secrets, backend internals, admin logic, or private company materials.

## Application Structure

The production website uses a Next.js App Router architecture with route-based pages for the public website experience. Public sections include the homepage, services, portfolio, case studies, blog, testimonials, contact, consultation, studio, careers, privacy policy, terms, sitemap, and robots routes.

## Reusable Frontend Components

The site is built from reusable UI sections and components:

- Navigation and responsive mobile menu.
- Hero and visual canvas components.
- Service category filters.
- Portfolio category filters.
- Reusable section blocks.
- Generated portfolio and case-study visual cards.
- Responsive CTA and content sections.

## Data-Driven Pages

Services, portfolio entries, case studies, and blog pages are generated from structured content data in the production project. This makes the website easier to maintain and keeps repeated layouts consistent across many pages.

## Generated Visual Assets

The live site uses custom generated visuals for selected work and case-study cards. These visuals were created to avoid using raw PDF screenshots as primary thumbnails and to keep the website visually consistent with the Digital Terrene red, black, and off-white design system.

## Production Integrations

The live production website includes backend integrations for forms, internal workflow, protected admin operations, and LinkedIn OAuth support.

Those backend details are intentionally omitted from this public showcase repository.

## Deployment

The production site is deployed with GitHub and Hostinger and is available at:

https://digitalterrene.online
