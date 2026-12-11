<?php
/** Osnovna postava ogledne teme. Rezervacije su klijentska demonstracija. */
defined( 'ABSPATH' ) || exit;
function veter_mkc_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'automatic-feed-links' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'responsive-embeds' );
    add_theme_support( 'align-wide' );
    add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
    add_theme_support( 'editor-styles' );
    add_editor_style( 'assets/site.css' );
    register_nav_menus( array( 'primary' => 'Glavni izbornik' ) );
}
add_action( 'after_setup_theme', 'veter_mkc_setup' );
function veter_mkc_enqueue() {
    $version = wp_get_theme()->get( 'Version' );
    wp_enqueue_style( 'veter-mkc-style', get_theme_file_uri( 'assets/site.css' ), array(), $version );
    wp_enqueue_script( 'veter-mkc-rules', get_theme_file_uri( 'assets/rules.js' ), array(), $version, true );
    wp_enqueue_script( 'veter-mkc-demo', get_theme_file_uri( 'assets/demo.js' ), array( 'veter-mkc-rules' ), $version, true );
}
add_action( 'wp_enqueue_scripts', 'veter_mkc_enqueue' );
function veter_mkc_robots( $robots ) {
    $robots['noindex'] = true;
    $robots['nofollow'] = true;
    unset( $robots['index'], $robots['follow'] );
    return $robots;
}
add_filter( 'wp_robots', 'veter_mkc_robots' );
function veter_mkc_customize( $manager ) {
    $manager->add_section( 'veter_mkc_hero', array( 'title' => 'MKC — početni naslov' ) );
    $fields = array( 'title' => array( 'Stara škola.', 'Prvi redak naslova' ), 'highlight' => array( 'Novi ritam.', 'Drugi redak naslova (promjenom se rukopis zamjenjuje tekstom)' ) );
    foreach ( $fields as $key => $field ) {
        $id = 'veter_mkc_' . $key;
        $manager->add_setting( $id, array( 'default' => $field[0], 'sanitize_callback' => 'sanitize_text_field' ) );
        $manager->add_control( $id, array( 'label' => $field[1], 'section' => 'veter_mkc_hero', 'type' => 'text' ) );
    }
}
add_action( 'customize_register', 'veter_mkc_customize' );
