import { IsString } from "class-validator";


export class CreateCarDto {

    @IsString({message: 'el brand debe ser un string'})
    readonly brand: string;

    @IsString()// mensaje por defecto
    readonly model: string;
}


//los dto son para validar la data que viene en el body
//readonly para que no se pueda modificar el valor una vez creado el objeto