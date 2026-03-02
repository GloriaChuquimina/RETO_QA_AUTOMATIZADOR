Feature:Registro de productos
Scenario 1:Login-Agregar producto al carrito
Given(Dado) que el usuario ha inicioado exitosamente.
When(Cuando) el usuario selecciona una "Laptop" y hace clic en "Ass to cart".
Then(Entonces) debe de mostrar una pagina del producto y el boton de "Add to cart"
and(y)se muestra un mensaje de confirmacion de agregado "Product added"

Feature:Eliminacion de producto
Scenario 2:Eliminar producto agregado al carrito
Given(Dado) que el usuario tiene un producto agregado previamente en el carrito.
When(Cuando) el usuario navegada hacia "Cart" 
and hace clic en el botón "Delete".
Then(Entonces) debe el producto debe desaparecer de la lista de la tabla del carrito.


Feature:Registro de usuarios de la aplicación(Caso de Falla)
Scenario 3: Registro de Usuario.
Given(Dado) que el usuario se encuentra en la pagina de inicio del sisitema.
When(Cuando) hace clic en "Sign up"
and(y) ingresa el "Username" y "Password"
and hace clic en el botón "Sign up"
Then(Entonces) el sistema debe de mostrar un modal con el mensaje "Sign up successful." 

Feature:Envio de mensajes
Scenario 4: Registro de mensaje.
Given(Dado) que el usuario se encuentra en la pagina de inicio del sisitema.
When(Cuando) hace clic en "Contact"
and(y) ingresa el "Contact Email","Contact Name" y "Message"
and hace clic en el botón "Send message"
Then(Entonces) el sistema debe de mostrar un modal con el mensaje "Thanks for the message!!" 

