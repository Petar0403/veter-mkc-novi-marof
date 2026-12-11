from pathlib import Path
import json,re,shutil,zipfile
ROOT=Path(__file__).resolve().parents[1]
src=ROOT/'src'
out=ROOT/'dist'
out.mkdir(exist_ok=True)
for path in src.rglob('*'):
    if path.is_file():
        dest=out/path.relative_to(src)
        dest.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(path,dest)
html=(src/'index.html').read_text(encoding='utf8')
theme=ROOT/'wordpress'/'veter-mkc'
theme.mkdir(parents=True,exist_ok=True)
shutil.copytree(src/'assets',theme/'assets',dirs_exist_ok=True)
css=(src/'assets/site.css').read_text(encoding='utf8')
(theme/'style.css').write_text(css.split('*/',1)[0]+'*/\n',encoding='utf8')
body=html.split('<body>',1)[1].split('</body>')[0]
header,rest=body.split('<main id="sadrzaj">',1)
main,footer=rest.split('</main>',1)
main='<main id="sadrzaj">'+main+'</main>'
main=re.sub(r'src="(assets/[^"]+)"',lambda m:'src="<?php echo esc_url( get_theme_file_uri( \''+m[1]+'\' ) ); ?>"',main)
def anchors(text):
    return re.sub(r'href="#([^"]+)"',lambda m:'href="<?php echo esc_url( home_url( \'/#'+m[1]+'\' ) ); ?>"',text)
header=anchors(header)
(theme/'header.php').write_text("""<?php
/** Zaglavlje ogledne teme. */
defined( 'ABSPATH' ) || exit;
?><!doctype html>
<html <?php language_attributes(); ?>>
<head><meta charset="<?php bloginfo( 'charset' ); ?>"><meta name="viewport" content="width=device-width, initial-scale=1"><?php wp_head(); ?></head>
<body <?php body_class(); ?>><?php wp_body_open(); ?>
"""+header,encoding='utf8')
(theme/'footer.php').write_text("<?php defined( 'ABSPATH' ) || exit; ?>\n"+anchors(footer)+"\n<?php wp_footer(); ?></body></html>",encoding='utf8')
main=main.replace('Stara škola.',"<?php echo esc_html( get_theme_mod( 'veter_mkc_title', 'Stara škola.' ) ); ?>")
start=main.index('<em><span class="sr-only">Novi ritam.')
end=main.index('</em>',start)+5
main=main[:start]+'''<?php if ( 'Novi ritam.' === get_theme_mod( 'veter_mkc_highlight', 'Novi ritam.' ) ) : ?>'''+main[start:end]+'''<?php else : ?><em style="font-size:.77em;overflow-wrap:anywhere"><?php echo esc_html( get_theme_mod( 'veter_mkc_highlight', 'Novi ritam.' ) ); ?></em><?php endif; ?>'''+main[end:]
part=theme/'template-parts'/'landing.php'
part.parent.mkdir(exist_ok=True)
part.write_text("<?php defined( 'ABSPATH' ) || exit; ?>\n"+main,encoding='utf8')
(theme/'front-page.php').write_text("""<?php
defined( 'ABSPATH' ) || exit;
get_header();
get_template_part( 'template-parts/landing' );
get_footer();
""",encoding='utf8')
functions="""<?php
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
"""
(theme/'functions.php').write_text(functions,encoding='utf8')
for name in ['index.php','page.php','single.php']:
    (theme/name).write_text("""<?php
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
""",encoding='utf8')
(theme/'404.php').write_text("""<?php defined( 'ABSPATH' ) || exit; get_header(); ?>
<main id="sadrzaj" class="section-pad"><h1>Ova stranica nije pronađena.</h1><p><a class="text-link" href="<?php echo esc_url( home_url( '/' ) ); ?>">Vrati se na početnu</a></p></main>
<?php get_footer(); ?>
""",encoding='utf8')
(theme/'README.txt').write_text("""MKC Novi Marof — ogledna WordPress tema 0.2.0
Autor Veter j.d.o.o.
Radni prikaz za prezentaciju, 11. prosinca 2026.

Instalacija u zasebnu testnu WordPress instalaciju.
Izgled > Teme > Dodaj novu > Prenesi temu. Učitaj ZIP, aktiviraj temu.
Početna se prikazuje automatski kroz front-page.php.
Prvi dio naslova mijenja se u Izgled > Prilagodi > MKC — početni naslov.
Obični sadržaji stranica i objava uređuju se standardnim WordPress uređivačem.
Raspored i demonstracijski program početne trenutačno su u predlošku.
Izvorni HTML, CSS i JavaScript u repozitoriju proizvode i Sites prikaz.

Instalacija u WordPress nije provedena u ovoj sesiji.
Tema je početna podloga za daljnji razvoj, bez pravih korisničkih računa i slanja obrazaca.
Ogledne interakcije čuvaju podatke samo u memoriji preglednika i resetiraju se osvježavanjem.
Tema dodaje noindex i nofollow dok traje ogled. Produkciju treba zasebno pripremiti.
Postojeće web-stranice i domene nisu mijenjane.

Rezervacije, uloge, obavijesti i podaci u sljedećoj fazi pripadaju zasebnom dodatku.
Fotografije su uključene u paket za ogledni prikaz. Izvori su u LICENSES.md.
Provjeriti prava i zamijeniti vlastitim odobrenim fotografijama za konačnu objavu.
Autor izvornog koda Veter j.d.o.o., licenca GPL-2.0-or-later.
Prava na fotografije nisu dio licence koda.
""",encoding='utf8')
(theme/'LICENSES.md').write_text("""# Licence i izvori

Izvorni kod teme i oglednog prikaza — Veter j.d.o.o., GPL-2.0-or-later.
Tekst licence https://www.gnu.org/licenses/old-licenses/gpl-2.0.html

Nema preuzetih predložaka, vanjskih JavaScript biblioteka ni plaćenih dodataka.
Naslov „Novi ritam.” izveden je izvornim SVG putanjama. Koriste se sustavni fontovi posjetitelja. Fontovi nisu uključeni u paket.

Noćna fotografija pročelja © BorisMatijasec prema izvornim metapodacima, dostavio korisnik.\nFotografija radionice iz javne galerije Varaždinske županije.
Nije utvrđena otvorena licenca za njihovu daljnju uporabu. Prava ostaju njihovim nositeljima.
Koriste se kao privremena podloga prema nalogu za prezentaciju.
Za produkciju zamijeniti vlastitim fotografijama ili pribaviti odobrenje.
Izvor https://varazdinska-zupanija.hr/vijesti/stara-skola-postala-novi-dom-mladih-novi-marof-otvorio-multifunkcionalni-centar-vrijedan-1-5-milijuna-eura.html
Provjereno 11. prosinca 2026.
""",encoding='utf8')
art=ROOT/'artifacts'
art.mkdir(exist_ok=True)
with zipfile.ZipFile(art/'veter-mkc-ogledna-tema-0.2.0.zip','w',zipfile.ZIP_DEFLATED) as z:
    for p in theme.rglob('*'):
        if p.is_file():z.write(p,p.relative_to(theme.parent).as_posix())
print('Build',len(list(out.rglob('*'))),'datoteka i mapa. WordPress paket', (art/'veter-mkc-ogledna-tema-0.2.0.zip').stat().st_size)
