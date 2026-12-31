export const business = {
  name: 'Warsi Decoration',
  address: '1054, Saidapur, Satara, Maharashtra 415002',
  whatsapp: '918429875516',
  phone: '+91 84298 75516',
  secondWhatsApp: '918208850499',
  secondPhone: '+91 82088 50499',
};
export const services = [
  {id:'gypsum', name:'Gypsum false ceiling', short:'Gypsum ceilings', image:117, desc:'Layered gypsum profiles, clean edges and considered recessed lighting transform the overhead plane.', detail:'Explore elegant perimeter drops, geometric trays and soft cove-light compositions suited to contemporary spaces.', features:['Layered & recessed profiles','Geometric and minimalist designs','Cove-light provisions']},
  {id:'pop', name:'POP & decorative ceilings', short:'POP ceilings', image:74, desc:'Sculptural plaster-of-Paris ceiling details, from subtle moulded borders to expressive focal motifs.', detail:'Combine curved forms, crafted patterns and decorative borders to create a ceiling with its own character.', features:['Decorative ceiling patterns','Custom shapes & medallions','Moulded borders']},
  {id:'pvc', name:'PVC & panel ceilings', short:'PVC ceilings', image:54, desc:'Practical panel-based finishes in contemporary and warm wood-look palettes.', detail:'Explore panel arrangements, contrasting bands and patterned ceiling surfaces for different interiors.', features:['Wood-look panels','Clean panel layouts','Contrasting trims']},
  {id:'walls', name:'Wall POP & patra finish', short:'Patra & wall finishes', image:110, desc:'Make blank walls feel architectural through texture, panelling and detailed plaster finishes.', detail:'Explore wall profiles, statement backdrops and patra-style finishes that balance with your ceiling and furniture.', features:['Textured wall treatments','Wall POP work','Patra finishes']},
  {id:'wallpaper', name:'Wallpaper & feature walls', short:'Wallpaper', image:107, desc:'Layer pattern, colour and character with a carefully chosen wall covering or accent surface.', detail:'From soft tonal backgrounds to expressive feature walls, use pattern and proportion to make a space feel cohesive.', features:['Feature-wall concepts','Pattern selection','Coordinated wall finishes']},
  {id:'partitions', name:'Cera board, grid & partitions', short:'Grid & partitions', image:105, desc:'Define spaces and ceiling layouts with board, grid and partition solutions.', detail:'Consider board and grid systems suited to the site requirements, ceiling configuration and desired final finish.', features:['Cera board work','Grid ceiling layouts','Partition work']},
  {id:'moulding', name:'Moulding & decorative flowers', short:'Decorative moulding', image:75, desc:'Add character in the details with moulded trim, floral motifs and ceiling accents.', detail:'Use refined borders and decorative motifs to connect the room’s architectural elements.', features:['Floral & decorative motifs','Ceiling trims','Profile detailing']},
  {"id":"false","name":"False ceiling designs","short":"False ceilings","image":37,"desc":"Frame a seating area with a floating tray or follow the room perimeter with a thin ribbon of warm light.","features":["Floating trays","LED coves","Minimal profiles"]},
  {"id":"frames","name":"Decorative openings & frames","short":"Openings & frames","image":101,"desc":"Give the transition between rooms its own character with a sculpted arch or a crisp, timber-lined opening.","features":["Arched passages","Door surrounds","Layered trim"]},
  {"id":"punning","name":"Punning & surface finishing","short":"Punning","image":113,"desc":"Prepare plastered surfaces for paint and grazing light with a smooth, even finish around corners and curves.","features":["Wall levelling","Ceiling preparation","Smooth plaster"]},
  {"id":"screens","name":"PVC partitions","short":"PVC partitions","image":106,"desc":"Separate a foyer from a lounge with a light-filtering screen, or use vertical fins to frame a dining nook.","features":["Slat dividers","Patterned screens","Privacy panels"]},
  {"id":"panels","name":"PVC decorative wall panels","short":"PVC wall panels","image":115,"desc":"Combine fine fluting, contrasting inlays and warm timber tones behind the television or bed.","features":["Fluted panels","Accent strips","Media walls"]},
  {"id":"floral","name":"Decorative floral ceilings","short":"Floral ceilings","image":119,"desc":"Centre a chandelier in a plaster rosette or build a canopy of overlapping petals with a soft illuminated edge.","features":["Ceiling roses","Petal profiles","Relief motifs"]},
  {"id":"wood","name":"Wooden-finish ceilings","short":"Wood finishes","image":118,"desc":"Continue the tone of the joinery overhead with parallel grain, a timber inset or slender wood-look battens.","features":["Linear battens","Timber insets","Grain matching"]},
  {"id":"grid","name":"Grid ceiling designs","short":"Grid ceilings","image":103,"desc":"Set a rhythm above a workspace with modular tiles, open cells and light panels aligned to the grid.","features":["Suspended tiles","Open cells","Lighting layouts"]},
];
export const photo = (id) => '/media/photos/photo-'+String(id).padStart(2,'0')+'.jpg';
export const poster = (id) => '/media/posters/clip-'+String(id).padStart(2,'0')+'.jpg';
export const clip = (id) => '/media/videos/clip-'+String(id).padStart(2,'0')+'.mp4';
