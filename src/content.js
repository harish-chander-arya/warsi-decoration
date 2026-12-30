export const business = {
  name: 'Warsi Decoration',
  address: '1054, Saidapur, Satara, Maharashtra 415002',
  whatsapp: '918429875516',
  phone: '+91 84298 75516',
  secondWhatsApp: '918208850499',
  secondPhone: '+91 82088 50499',
};
export const services = [
  {id:'gypsum', name:'Gypsum false ceiling', short:'Gypsum ceilings', image:76, desc:'Layered gypsum profiles, clean edges and considered recessed lighting transform the overhead plane.', detail:'Explore elegant perimeter drops, geometric trays and soft cove-light compositions suited to contemporary spaces.', features:['Layered & recessed profiles','Geometric and minimalist designs','Cove-light provisions']},
  {id:'pop', name:'POP & decorative ceilings', short:'POP ceilings', image:74, desc:'Sculptural plaster-of-Paris ceiling details, from subtle moulded borders to expressive focal motifs.', detail:'Combine curved forms, crafted patterns and decorative borders to create a ceiling with its own character.', features:['Decorative ceiling patterns','Custom shapes & medallions','Moulded borders']},
  {id:'pvc', name:'PVC & panel ceilings', short:'PVC ceilings', image:54, desc:'Practical panel-based finishes in contemporary and warm wood-look palettes.', detail:'Explore panel arrangements, contrasting bands and patterned ceiling surfaces for different interiors.', features:['Wood-look panels','Clean panel layouts','Contrasting trims']},
  {id:'walls', name:'Wall POP & patra finish', short:'Wall finishes', image:6, desc:'Make blank walls feel architectural through texture, panelling and detailed plaster finishes.', detail:'Explore wall profiles, statement backdrops and patra-style finishes that balance with your ceiling and furniture.', features:['Textured wall treatments','Wall POP work','Patra finishes']},
  {id:'wallpaper', name:'Wallpaper & feature walls', short:'Wallpaper', image:9, desc:'Layer pattern, colour and character with a carefully chosen wall covering or accent surface.', detail:'From soft tonal backgrounds to expressive feature walls, use pattern and proportion to make a space feel cohesive.', features:['Feature-wall concepts','Pattern selection','Coordinated wall finishes']},
  {id:'partitions', name:'Cera board, grid & partitions', short:'Grid & partitions', image:47, desc:'Define spaces and ceiling layouts with board, grid and partition solutions.', detail:'Consider board and grid systems suited to the site requirements, ceiling configuration and desired final finish.', features:['Cera board work','Grid ceiling layouts','Partition work']},
  {id:'moulding', name:'Moulding & decorative flowers', short:'Decorative moulding', image:41, desc:'Add character in the details with moulded trim, floral motifs and ceiling accents.', detail:'Use refined borders and decorative motifs to connect the room’s architectural elements.', features:['Floral & decorative motifs','Ceiling trims','Profile detailing']},
];
export const photo = (id) => '/media/photos/photo-'+String(id).padStart(2,'0')+'.jpg';
export const poster = (id) => '/media/posters/clip-'+String(id).padStart(2,'0')+'.jpg';
export const clip = (id) => '/media/videos/clip-'+String(id).padStart(2,'0')+'.mp4';
