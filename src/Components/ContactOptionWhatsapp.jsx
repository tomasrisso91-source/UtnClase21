export default function ContactOptionWhatsapp(props){

    return (
        <div>
            <img src={props.url_profile} alt={props.name} />
            <div>
                <span>{props.name}</span>
                <span>{props.last_message_content}</span>
            </div>
            <div>
                <span>{props.last_message_time}</span>
                {props.is_pinned && <span>fijado</span>}
                {props.unread_messages > 0 && <span>{props.unread_messages}</span>}
            </div>
        </div>
    )
}

/*
Crear el componente ContactOptionWhatsapp
  props:
    url_profile: string
    name: string
    last_message_time: string
    is_pinned: boolean
    unread_messages: number
    last_message_content: string

Ejemplo de uso:
en el <App/>
  <ContactOptionWhatsapp
    url_profile={'https://mdbcdn.b-cdn.net/img/new/avatars/2.webp'}
    name={'Jonh Smith'}
    last_message_time={'08:27'}
    last_message_content={"testing"}
    unread_messages={5}
    is_pinned={true}
  />

Tener en cuenta que tanto el is_pinned como el unread_messages van a tener renderizado condicional, es decir, si estan/tienen un valor deberian mostrarse sino, no mostrarse.
El estatus del mensaje (enviando, enviado, recibido, leido) NO hace falta
NO es necesario aplicar estilos, solo estructura HTML


Seguir la referencia de ./ContactOptionWhatsapp.png


*/