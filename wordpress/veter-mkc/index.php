<?php
defined( 'ABSPATH' ) || exit;
get_header(); ?>
<main id="sadrzaj" class="section-pad">
<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
<article <?php post_class(); ?>>
<h1 style="font-size:clamp(2rem,4vw,4rem);line-height:1.2;margin-bottom:28px;"><?php the_title(); ?></h1>
<div class="entry-content"><?php the_content(); ?></div>
<?php wp_link_pages(); ?>
</article>
<?php endwhile; the_posts_navigation(); else : ?>
<h1>Sadržaj još nije objavljen.</h1>
<p>Vrati se na početnu stranicu i pogledaj ogledni program.</p>
<?php endif; ?>
</main>
<?php get_footer(); ?>
