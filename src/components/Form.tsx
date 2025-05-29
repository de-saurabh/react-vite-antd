import React, {useEffect, useState} from 'react';
import {Button, Form, Input, InputNumber} from 'antd';
import AntTable, {type DataType} from "./AntTable.tsx";

// const layout = {
//     labelCol: { span: 8 },
//     wrapperCol: { span: 32 },
// };

const validateMessages = {
    required: '${label} is required!',
    types: {
        email: '${label} is not a valid email!',
        number: '${label} is not a valid number!',
    },
    number: {
        range: '${label} must be between ${min} and ${max}',
    },
};


const AntForm: React.FC = () => {
    const [formData, setFormData] = useState<DataType[]>([]);

    const onFinish = (values: { user: Omit<DataType, 'key'> }) => {
        const newEntry: DataType = {
            ...values.user,
            key: Date.now(), // ensures a unique key
        };
        setFormData((prev) => [...prev, newEntry]);
    };
    useEffect(() => {
        if (formData) {
            console.log('Updated formData state:', formData); // logs when state is updated
        }
    }, [formData]);
    return (
        <>
            <Form
                name="nest-messages"
                onFinish={onFinish}
                style={{maxWidth: 600}}
                validateMessages={validateMessages}
            >
                <Form.Item name={['user', 'name']} label="Name" rules={[{required: true}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name={['user', 'email']} label="Email" rules={[{type: 'email'}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name={['user', 'age']} label="Age" rules={[{type: 'number', min: 0, max: 99}]}>
                    <InputNumber/>
                </Form.Item>
                <Form.Item name={['user', 'website']} label="Website">
                    <Input/>
                </Form.Item>
                <Form.Item name={['user', 'introduction']} label="Introduction">
                    <Input.TextArea/>
                </Form.Item>
                <Form.Item label={null}>
                    <Button type="primary" htmlType="submit">
                        Submit
                    </Button>
                </Form.Item>
            </Form>
            {((formData.length > 0) ? <AntTable data={formData}/> : null)}
        </>
    );
}

export default AntForm;