var RESTFUL_HOST = "http://localhost:3000/";

var MovieViewModel = function (data, data2) {
    this.headerText = "Add Movie";
    this.btnText = "Create";
    this.name = ko.observable();
    if (data != null) {
        this.headerText = "Edit Movie";
        this.btnText = "Update";
        this.id = ko.observable(data.id);
        this.name = ko.observable(data.name);
        if (data2 != null) {
            var aux = [], newData = [];
            for (var i in data2) {
                if ($.inArray(data2[i].filmographyType.id, aux) < 0) {
                    newData.push(data2[i].filmographyType);
                    aux[i] = data2[i].filmographyType.id;
                }
            }
            this.filmographyTypes = ko.observableArray(jsonToModelArray(newData, "FilmographyTypeViewModel", data2));
        }
    }
};

var StaffViewModel = function (data) {
    this.id = ko.observable(data.id);
    this.name = ko.observable(data.name);
};

var FilmographyTypeViewModel = function (data, data2) {
    this.id = ko.observable(data.id);
    this.name = ko.observable(data.name);
    var newData = [];
    for (var i in data2) {
        if (data2[i].filmographyType.id == data.id) {
            newData.push(data2[i].person);
        }
    }
    this.staffs = ko.observableArray(jsonToModelArray(newData, "StaffViewModel"));
};

var ViewModel = function () {
    var self = this;
    this.movie = ko.observable();
    this.CUMovie = ko.observable();
    this.movies = ko.observableArray();
    this.searchMovie = ko.observable("");
    this.staff = ko.observableArray();
    this.staffs = ko.observableArray();
    this.searchStaff = ko.observable("");
    self.updateMovieList = function () {
        $.getJSON(RESTFUL_HOST + "movies?searchNames=" + self.searchMovie()).done(function (items) {
            self.movies(jsonToModelArray(items, "MovieViewModel", null));
        });
    };
    self.updateStaffList = function () {
        $.getJSON(RESTFUL_HOST + "people?searchNames=" + self.searchStaff()).done(function (items) {
            self.staffs(jsonToModelArray(items, "StaffViewModel", null));
        });
    };
    self.showMovie = function (movie) {
        $(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "movies/" + movie.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?movieId=" + movie.id()).done(function (item2) {
                self.movie(new MovieViewModel(item, item2));
                $("#showMovie").show();
                $('.nav-tab').tab('show');
            });
        });
    };
    self.showStaff = function (person) {
        $.getJSON(RESTFUL_HOST + "filmographies?personId=" + person.id()).done(function (item) {
            self.staff(new StaffViewModel(item));
        });
    };
    self.editMovie = function (movie) {
        $(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "movies/" + movie.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?movieId=" + movie.id()).done(function (item2) {
                self.CUMovie(new MovieViewModel(item, item2));
                $("#CUMovie").show();
            });
        });
    };
    self.updateMovie = function (data, event) {
        $.ajax({
            type: "PUT",
            url: RESTFUL_HOST + "movies/" + data.id(),
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data),
            dataType: "json"
        });
    };
    self.addMovie = function () {
        $(".mainContent").hide();
        self.CUMovie(new MovieViewModel(null, null));
        $("#CUMovie").show();
    };
    self.createMovie = function (data, event) {
        $.ajax({
            type: "POST",
            url: RESTFUL_HOST + "movies",
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data),
            dataType: "json"
        });
    };
};

function jsonToModelArray(items, view, items2) {
    var newItems = [];
    for (var i = 0; i < items.length; i++) {
        newItems.push(new window[view](items[i], items2));
    }
    return newItems;
}

$(function () {
    var VM = new ViewModel();
    ko.applyBindings(VM);
    VM.updateMovieList();
});