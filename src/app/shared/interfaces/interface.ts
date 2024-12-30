export interface Service {
    id: string,
    service_name: string,
    category_id: string,
    service_info: string,
    Category: {
        icon_url: string
    }
};

export interface Operator {
    id: string,
    biller_name: string,
    category_key: string,
    dhanpe_operator_id: number,
    instantpay_biller_id: string,
    icon_url: string,
};

export interface Plan {
    id: string,
    biller_id: string,
    plan_amount: number,
    data_benefits: string,
    plan_id: string,
    plan_validity: string,
    sms_benefits: string,
    telecom_circle_id: string,
    plan_description: string,
    talktime_benefits: string
};

export interface LinkedAccount {
    id: string,
    nickname: string,
    consumer_number: string,
    Biller: {
        id: string,
        biller_name: string,
        instantpay_biller_id: string,
        dhanpe_operator_id: any,
        icon_url: string
    }
};

export interface Pay {
    amount: number,
    biller_id: string,
    consumer_number: string,
    linked_account_id: string,
    service_id: string
}

export interface Event {
    detail: {
        value: any
    }
}

export interface Contact {
    name: string,
    number: string
}
export interface Policy {
    title: string,
    description: string,
    link: string
}