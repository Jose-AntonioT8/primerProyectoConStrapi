
export default {
 info: {
    singularName: 'usuario',
    pluralName: 'usuarios',
    displayName: 'Usuario',
    description: 'Modelo de usuario del sistema',
  },
  options: {
    draftAndPublish: false,
  },
  attributes: {
    nombre: {
      type: 'string',
      required: true,
    },
    correo: {
      type: 'email',
      required: true,
      unique: true,
    },
    contraseña: {
      type: 'password',
      required: true,
    },
    planes: {
      type: 'relation',
      relation: 'oneToMany',
      target: 'api::plan.plan',
      mappedBy: 'usuario',
    },
  },
} ;
