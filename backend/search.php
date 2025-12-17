<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$method = $_SERVER['REQUEST_METHOD'];
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';

$suggestionsData = [
    [
        'cityName' => 'Delhi',
        'placeId'  => 'ChIJL_P_CXMEDTkRw0ZdG-0GVvw',
        'state'    => 'Delhi',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Dehradun',
        'placeId'  => 'ChIJx1P8sN8ZDTkRrF2K4N7bJ1E',
        'state'    => 'Uttarakhand',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Mumbai',
        'placeId'  => 'ChIJwe1EZjDG5zsRaYxkjY_tpF0',
        'state'    => 'Maharashtra',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Bangalore',
        'placeId'  => 'ChIJbU60yXAWrjsR4E9-UejD3_g',
        'state'    => 'Karnataka',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Chennai',
        'placeId'  => 'ChIJYTN9E0kUrjsRV9dO4k9R5Yw',
        'state'    => 'Tamil Nadu',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Kolkata',
        'placeId'  => 'ChIJZ_YISduC-DkRvCxsj-Yw40M',
        'state'    => 'West Bengal',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Hyderabad',
        'placeId'  => 'ChIJx9Lr6tqZyzsR1lH0p3KqWkE',
        'state'    => 'Telangana',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Pune',
        'placeId'  => 'ChIJARr2K7P0wjsRk5E3CzN3R6Y',
        'state'    => 'Maharashtra',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Ahmedabad',
        'placeId'  => 'ChIJx7DqI2nDXjkR4cJ5XKxG0bA',
        'state'    => 'Gujarat',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Jaipur',
        'placeId'  => 'ChIJp5l5u7vQbDkR6wDkF1p1q2M',
        'state'    => 'Rajasthan',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Chandigarh',
        'placeId'  => 'ChIJVw5Z1Jp0DTkR9ZbXkXW1a9I',
        'state'    => 'Chandigarh',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Lucknow',
        'placeId'  => 'ChIJq9t5G7Hk3zkR8XcF9Fz5N3o',
        'state'    => 'Uttar Pradesh',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Kanpur',
        'placeId'  => 'ChIJ6Z8l3x0FjTkR2YQ0Ff2M9eY',
        'state'    => 'Uttar Pradesh',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Indore',
        'placeId'  => 'ChIJn5l8E4xkbDkR0B6E4C6P7L0',
        'state'    => 'Madhya Pradesh',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Bhopal',
        'placeId'  => 'ChIJz1p9uH7sbDkR4S2FZ5F9P2M',
        'state'    => 'Madhya Pradesh',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Patna',
        'placeId'  => 'ChIJq6qq6GQHDTkR9X7p1kF8XcY',
        'state'    => 'Bihar',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Ranchi',
        'placeId'  => 'ChIJw1Kp9hEoDTkR1J8C7Z9E4VY',
        'state'    => 'Jharkhand',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Guwahati',
        'placeId'  => 'ChIJZ6wKkH1XDTkR1R5xG7K8H3I',
        'state'    => 'Assam',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Bhubaneswar',
        'placeId'  => 'ChIJd1Z9l3n2DTkR7V5k4H1X8YI',
        'state'    => 'Odisha',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Visakhapatnam',
        'placeId'  => 'ChIJ1Z9k6H0ZDTkR6X8G7J5V4YI',
        'state'    => 'Andhra Pradesh',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Vijayawada',
        'placeId'  => 'ChIJpZ9K8E7ZDTkR7J5X6H1V4YI',
        'state'    => 'Andhra Pradesh',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Coimbatore',
        'placeId'  => 'ChIJb0zQ0cNWrjsR5W8F6K7P8IY',
        'state'    => 'Tamil Nadu',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Madurai',
        'placeId'  => 'ChIJ7W5F6XkUrjsR9Z5K8H7P4IY',
        'state'    => 'Tamil Nadu',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Kochi',
        'placeId'  => 'ChIJp9ZK8F7WrjsR6H5X7J4V8IY',
        'state'    => 'Kerala',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Trivandrum',
        'placeId'  => 'ChIJX7Z8H5FVrjsR9K6J5P4V8IY',
        'state'    => 'Kerala',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Surat',
        'placeId'  => 'ChIJpZ8F7H5DXjkR9K6X5V4P8IY',
        'state'    => 'Gujarat',
        'country'  => 'India'
    ],
    [
        'cityName' => 'Vadodara',
        'placeId'  => 'ChIJ7F5X8Z9DXjkR6H5K4P8V9IY',
        'state'    => 'Gujarat',
        'country'  => 'India'
    ]
];


$input = json_decode(file_get_contents("php://input"), true);
$search = strtolower($input['query'] ?? '');

$suggestions = [];

foreach ($suggestionsData as $item) {
    if (strpos(strtolower($item['cityName']), $search) === 0) {
        $suggestions[] = $item;
    }
}

if ($method == 'POST' && $contentType == 'application/json') {
    echo json_encode(
        [
            'status' => true,
            'data' => $suggestionsData
        ]
    );
}
