<!DOCTYPE html>
<html>
<head>
    <title>Upload Test</title>
</head>
<body>
    <h1>File Upload Test</h1>
    <form action="/upload-test" method="POST" enctype="multipart/form-data">
        @csrf
        <input type="file" name="file" accept=".csv,.xlsx,.xls">
        <button type="submit">Upload</button>
    </form>
</body>
</html>
