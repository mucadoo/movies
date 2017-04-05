var RESTFUL_HOST = "http://localhost:3000/";

var MovieViewModel = function (data, data2) {
	var self = this;
    this.headerText = "Add Movie";
    this.btnText = "Create";
    this.name = ko.observable();
    if (data != null) {
        this.headerText = "Edit Movie";
        this.btnText = "Update";
        this.id = ko.observable(data.id);
        this.name = ko.observable(data.name);
        this.year = ko.observable(data.year);
        this.running_time = ko.observable(data.running_time);
		this.poster_link = ko.observable(data.poster_link);
        this.release_date = ko.observable(data.release_date);
        this.summary_text = ko.observable(data.summary_text);
        this.storyline = ko.observable(data.storyline);
        this.country = ko.observable(data.country);
        this.language = ko.observable(data.language);
        if(data.genres){
            this.genres = ko.observableArray(jsonToModelArray(data.genres, "GenreViewModel", null));
        }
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
	self.removeGenre = function(data) {
		self.genres.remove(data);
	};
	self.addGenre = function (genres) {
		var id = $("select[name='genre'] option:selected").val();
		var match = ko.utils.arrayFirst(genres(), function(item) {
			return id == item.id();
		});
		self.genres.push(match);
		$('#add-genre').modal('hide');
    };
    self.removeFilmography = function(data) {
        self.filmographyTypes.remove(data);
    };
    self.addStaff = function (types, people) {
        var typeId = $("select[name='type'] option:selected").val();
        var personId = $("select[name='person'] option:selected").val();
        var check = ko.utils.arrayFirst(self.filmographyTypes(), function(item) {
            return typeId == item.id();
        });
        var personTarget = ko.utils.arrayFirst(people(), function(item) {
            return personId == item.id();
        });
        if(!check){
            var typeTarget = ko.utils.arrayFirst(types(), function(item) {
                return typeId == item.id();
            });
            typeTarget.staffs.push(personTarget);
            self.filmographyTypes.push(typeTarget);
        } else {
            check.staffs.push(personTarget);
        }
        $('#add-staff').modal('hide');
    };
};

var StaffViewModel = function (data, data2) {
    this.headerText = "Add Staff";
    this.btnText = "Create";
    this.name = ko.observable();
	if (data != null) {
        this.headerText = "Edit Staff";
        this.btnText = "Update";
        this.id = ko.observable(data.id);
        this.name = ko.observable(data.name);
		this.poster_link = ko.observable(data.posterLink);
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

var FilmographyTypeViewModel = function (data, data2) {
    var self = this;
    this.id = ko.observable(data.id);
    this.name = ko.observable(data.name);
    var movies = [], staffs = [];
    for (var i in data2) {
        if (data2[i].filmographyType.id == data.id) {
            movies.push(data2[i].movie);
			staffs.push(data2[i].person);
        }
    }
	this.staffs = ko.observableArray(jsonToModelArray(staffs, "StaffViewModel", null));
    this.movies = ko.observableArray(jsonToModelArray(movies, "MovieViewModel", null));
    self.removeStaff = function(data) {
        self.staffs.remove(data);
    };
};

var GenreViewModel = function (data, data2) {
    this.id = ko.observable(data.id);
    this.name = ko.observable(data.name);
};

var ViewModel = function () {
    var self = this;
	this.movies = ko.observableArray();
	this.staffs = ko.observableArray();
	this.genres = ko.observableArray();
	this.filmographyTypes = ko.observableArray();
	this.searchMovie = ko.observable("");
	this.searchStaff = ko.observable("");
    this.movie = ko.observable();
	this.staff = ko.observable();
    this.CUMovie = ko.observable();
	this.CUStaff = ko.observable();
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
		$(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "people/" + person.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?personId=" + person.id()).done(function (item2) {
                self.staff(new StaffViewModel(item, item2));
                $("#showStaff").show();
                $('.nav-tab').tab('show');
            });
        });
    };
	self.addMovie = function () {
        $(".mainContent").hide();
        self.CUMovie(new MovieViewModel(null, null));
        $("#CUMovie").show();
    };
	self.addStaff = function () {
        $(".mainContent").hide();
        self.CUStaff(new StaffViewModel(null, null));
        $("#CUStaff").show();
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
	self.createStaff = function (data, event) {
        $.ajax({
            type: "POST",
            url: RESTFUL_HOST + "people",
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data),
            dataType: "json"
        });
    };
    self.editMovie = function (movie) {
        $(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "movies/" + movie.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?movieId=" + movie.id()).done(function (item2) {
                self.CUMovie(new MovieViewModel(item, item2));
                $("#CUMovie").show();
                $('.nav-tab').tab('show');
            });
        });
    };
	self.editStaff = function (person) {
        $(".mainContent").hide();
        $.getJSON(RESTFUL_HOST + "people/" + person.id()).done(function (item) {
            $.getJSON(RESTFUL_HOST + "filmographies?personId=" + person.id()).done(function (item2) {
                self.CUStaff(new StaffViewModel(item, item2));
                $("#CUStaff").show();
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
        $.ajax({
            type: "PUT",
            url: RESTFUL_HOST + "movies/" + data.id() + "/genres/",
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data.genres),
            dataType: "json"
        });
    };
	self.updateStaff = function (data, event) {
        $.ajax({
            type: "PUT",
            url: RESTFUL_HOST + "people/" + data.id(),
            contentType: "application/json; charset=utf-8",
            data: ko.toJSON(data),
            dataType: "json"
        });
    };
	self.showGenres = function (data) {
         $.getJSON(RESTFUL_HOST + "genres").done(function (items) {
            self.genres(jsonToModelArray(items, "GenreViewModel", null));
			$('#add-genre').modal('show');
        });
    };
	self.showStaffModal = function (data) {
		self.updateStaffList();
        $.getJSON(RESTFUL_HOST + "filmographyTypes").done(function (items) {
			self.filmographyTypes(jsonToModelArray(items, "FilmographyTypeViewModel", null));
			$('#add-staff').modal('show');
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