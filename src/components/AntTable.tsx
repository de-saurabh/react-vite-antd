import React from 'react';
import type {TableProps} from 'antd';
import {Table} from 'antd';

export interface DataType {
    name: string;
    email: string;
    age: number;
    website: string;
    introduction: string;
    key: number;
}

interface AntTableProps {
    data: DataType[]; // ✅ Correct prop type
}

const columns: TableProps<DataType>['columns'] = [
    {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        render: (text) => <a>{text}</a>,
    },
    {
        title: 'Email',
        dataIndex: 'email',
        key: 'email',
    },
    {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
    },
    {
        title: 'Website',
        dataIndex: 'website',
        key: 'website',
    },
    {
        title: 'Introduction',
        key: 'introduction',
        dataIndex: 'introduction',
    }
];


const AntTable: React.FC<AntTableProps> = ({data}) => <Table<DataType> columns={columns} dataSource={data}/>;

export default AntTable;