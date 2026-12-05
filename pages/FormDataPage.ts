import {Page, Locator} from "@playwright/test";

export class FormDataPage{ 
    private readonly name:Locator;
    private readonly email:Locator;
    private readonly address:Locator

    constructor(public page: Page) {
        this.name = page.locator('#name');
        this.email = page.locator('#email');
        this.address = page.locator('#address');


    }
    async enterName(name:string):Promise<void>{
        await this.name.fill(name);
    }
    async enterEmail(email:string):Promise<void>{
        await this.email.fill(email);
    }
    async enterAddress(address:string):Promise<void>{
        await this.address.fill(address);
    }
    async getName():Promise<string>{
        return await this.name.inputValue();
    }
    async getEmail():Promise<string>{
        return await this.email.inputValue();
    }
    async getAddress():Promise<string>{
        return await this.address.inputValue();
    }   

}