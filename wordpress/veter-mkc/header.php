<?php
/** Zaglavlje ogledne teme. */
defined( 'ABSPATH' ) || exit;
?><!doctype html>
<html <?php language_attributes(); ?>>
<head><meta charset="<?php bloginfo( 'charset' ); ?>"><meta name="viewport" content="width=device-width, initial-scale=1"><?php wp_head(); ?></head>
<body <?php body_class(); ?>><?php wp_body_open(); ?>

<a class="skip" href="<?php echo esc_url( home_url( '/#sadrzaj' ) ); ?>">Preskoči na sadržaj</a>
<header class="site-header">
<a class="brand" href="<?php echo esc_url( home_url( '/#pocetna' ) ); ?>" aria-label="MKC Novi Marof, početna"><svg class="logo" viewBox="0 0 146 48" fill="currentColor" aria-hidden="true"><path d="M1 43V6h12l10 17L33 6h12v37H34V24L23 41 12 24v19ZM50 6h12v14L75 6h15L73 23l17 20H74L62 28v15H50Z"/><path d="M122 16c-6-15-35-16-37 7-1 24 30 27 37 9l-10-5c-4 9-16 5-15-3 0-9 12-12 15-3Z"/><path d="M134 0v24m-12-12h24M125.5 3.5l17 17m0-17-17 17" stroke="var(--sun)" stroke-width="4.3"/></svg><span class="town">Novi<br>Marof</span></a>
<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="glavni-izbornik"><span>Izbornik</span><span class="menu-bars" aria-hidden="true"></span></button>
<nav id="glavni-izbornik" aria-label="Glavni izbornik"><a href="<?php echo esc_url( home_url( '/#program' ) ); ?>">Program</a><a href="<?php echo esc_url( home_url( '/#prostori' ) ); ?>">Prostori</a><a href="<?php echo esc_url( home_url( '/#mladi' ) ); ?>">Tvoja ideja</a><a href="<?php echo esc_url( home_url( '/#o-centru' ) ); ?>">O centru</a><button type="button" class="button reserve" data-open="booking"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2v6m8-6v6M8 15h3m2 0h3"/></svg>Rezerviraj prostor</button></nav>
</header>
